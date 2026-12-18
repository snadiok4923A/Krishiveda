import { useEffect } from 'react'
import * as THREE from 'three'
import { useThree, useFrame } from '@react-three/fiber'
import { CAM_POS, CAM_TARGET, CAM_FOV, CAM_ROLL } from '../data/camera'
import { sampleVecTrack, sampleTrack, damp } from '../lib/math'
import { scroll } from '../lib/scroll'
import { envState } from '../lib/env'

/**
 * The camera is never animated directly — it samples the choreography tracks at
 * the current scroll position and eases toward that pose. Damping is what makes
 * a flicked scroll feel like a crane move instead of a cut.
 *
 * `rigState` is read by the postprocessing stack for its focus distance.
 */
export const rigState = {
  focus: 3.3,
  target: new THREE.Vector3(0, 1.2, 0),
  position: new THREE.Vector3(0.62, 1.3, 3.3),
}

const DEG = Math.PI / 180
const REF_ASPECT = 1.7

const wantPos = new THREE.Vector3()
const wantTgt = new THREE.Vector3()
const curPos = new THREE.Vector3()
const curTgt = new THREE.Vector3()

export default function CameraRig({ mobile = false }) {
  const { camera, size } = useThree()

  useEffect(() => {
    /* land on the hero framing before the first frame is presented */
    sampleVecTrack(CAM_POS, scroll.p, curPos)
    sampleVecTrack(CAM_TARGET, scroll.p, curTgt)
    camera.position.copy(curPos)
    camera.lookAt(curTgt)
  }, [camera])

  useFrame((state, dt) => {
    const p = scroll.p
    const t = state.clock.elapsedTime

    sampleVecTrack(CAM_POS, p, wantPos)
    sampleVecTrack(CAM_TARGET, p, wantTgt)

    const aspect = size.width / Math.max(size.height, 1)
    const portrait = 1 - THREE.MathUtils.smoothstep(aspect, 0.5, 0.85)
    const opening = portrait * (1 - THREE.MathUtils.smoothstep(p, 0.02, 0.14))
    wantTgt.x *= 1 - 0.93 * opening
    const portraitRoots = portrait * THREE.MathUtils.smoothstep(p, 0.55, 0.59)
      * (1 - THREE.MathUtils.smoothstep(p, 0.66, 0.70))
    const portraitDna = portrait * THREE.MathUtils.smoothstep(p, 0.735, 0.82)
      * (1 - THREE.MathUtils.smoothstep(p, 0.88, 0.90))
    wantTgt.x *= 1 - 0.92 * (portraitRoots + portraitDna)

    // Leave the top of a phone screen free for the genome caption.
    wantTgt.y += 0.30 * portraitDna

    if (mobile) {
      /* stand a little further back so the same story fits a narrow frame */
      wantPos.x *= 1.04
      wantPos.z *= 1.12
    }

    /* a breath of handheld float, strongest above ground */
    const air = 1 - envState.depth * 0.6
    wantPos.x += Math.sin(t * 0.21) * 0.014 * air
    wantPos.y += Math.cos(t * 0.17) * 0.011 * air
    wantTgt.x += Math.sin(t * 0.13) * 0.006 * air

    const k = 5.5
    curPos.set(
      damp(curPos.x, wantPos.x, k, dt),
      damp(curPos.y, wantPos.y, k, dt),
      damp(curPos.z, wantPos.z, k, dt)
    )
    curTgt.set(
      damp(curTgt.x, wantTgt.x, k, dt),
      damp(curTgt.y, wantTgt.y, k, dt),
      damp(curTgt.z, wantTgt.z, k, dt)
    )

    const roll = sampleTrack(CAM_ROLL, p)
    camera.position.copy(curPos)
    camera.up.set(Math.sin(roll), Math.cos(roll), 0)
    camera.lookAt(curTgt)

    /* keep the horizontal field constant so portrait screens still see the
       whole plant rather than a crop of it */
    let fov = sampleTrack(CAM_FOV, p)
    if (aspect < REF_ASPECT) {
      fov = (2 * Math.atan(Math.tan(fov * DEG * 0.5) * (REF_ASPECT / aspect))) / DEG
      // In portrait, fill the opening with the crop instead of a large strip
      // of bare soil. Ease back to the normal framing before the close-ups.
      // The macro shot still needs to read as a zoom on a narrow screen.
      const below = THREE.MathUtils.smoothstep(p, 0.542, 0.60)
      const closeup = THREE.MathUtils.smoothstep(p, 0.652, 0.711)
      const leave = 1 - THREE.MathUtils.smoothstep(p, 0.88, 0.915)
      const macro = portrait * below * leave
      fov = Math.min(fov, 88 - 31 * opening - (11 + 17 * closeup) * macro)
    }
    camera.fov = damp(camera.fov, fov, 6, dt)
    camera.updateProjectionMatrix()

    rigState.position.copy(curPos)
    rigState.target.copy(curTgt)
    rigState.focus = curPos.distanceTo(curTgt)
  })

  return null
}
