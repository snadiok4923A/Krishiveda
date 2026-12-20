import * as THREE from 'three'
import { useThree, useFrame } from '@react-three/fiber'
import { CAM_POS, CAM_TARGET, CAM_FOV, CAM_ROLL, PULLBACK, FOLLOW_END } from '../data/camera'
import { sampleVecTrack, sampleTrack } from '../lib/math'
import { scroll } from '../lib/scroll'
import { envState } from '../lib/env'

/**
 * Sample the same eased progress as the meshes. Easing world coordinates a
 * second time cuts across the camera path and can leave the lens underground
 * after the roots have already disappeared on a fast reverse scroll.
 *
 * `rigState` is read by the postprocessing stack for its focus distance.
 */
export const rigState = {
  focus: 3.3,
  pullback: 0,
  target: new THREE.Vector3(0, 1.2, 0),
  position: new THREE.Vector3(0.62, 1.3, 3.3),
}

const DEG = Math.PI / 180
const REF_ASPECT = 1.7

export default function CameraRig({ mobile = false }) {
  const { camera, size } = useThree()

  useFrame((state) => {
    const { position: eye, target } = rigState
    const p = scroll.p
    const t = state.clock.elapsedTime

    sampleVecTrack(CAM_POS, p, eye)
    sampleVecTrack(CAM_TARGET, p, target)

    const aspect = size.width / Math.max(size.height, 1)
    const portrait = 1 - THREE.MathUtils.smoothstep(aspect, 0.5, 0.85)
    const opening = portrait * (1 - THREE.MathUtils.smoothstep(p, 0.02, 0.14))
    target.x *= 1 - 0.93 * opening
    const portraitRoots = portrait * THREE.MathUtils.smoothstep(p, 0.55, 0.59)
      * (1 - THREE.MathUtils.smoothstep(p, 0.66, 0.70))
    const portraitDna = (1 - THREE.MathUtils.smoothstep(aspect, 0.85, 1.2)) * THREE.MathUtils.smoothstep(p, 0.735, 0.82)
      * (1 - THREE.MathUtils.smoothstep(p, 0.88, 0.90))
    target.x *= 1 - 0.92 * (portraitRoots + portraitDna)

    // Leave the top of a phone screen free for the genome caption.
    target.y += 0.30 * portraitDna

    // Constant relative zoom speed in the middle of the shot.
    const zoom = THREE.MathUtils.smoothstep(p, PULLBACK.start, PULLBACK.end)
    eye.z *= (PULLBACK.far / PULLBACK.near) ** zoom
    if (mobile) {
      /* stand a little further back so the same story fits a narrow frame */
      eye.x *= 1.04
      eye.z *= 1 + 0.12 * (1 - zoom)
    }

    /* a breath of handheld float, strongest above ground */
    const air = (1 - envState.depth * 0.6) * (1 - zoom)
    eye.x += Math.sin(t * 0.21) * 0.014 * air
    eye.y += Math.cos(t * 0.17) * 0.011 * air
    target.x += Math.sin(t * 0.13) * 0.006 * air

    const roll = sampleTrack(CAM_ROLL, p)
    camera.position.copy(eye)
    camera.up.set(Math.sin(roll), Math.cos(roll), 0)
    camera.lookAt(target)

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
      // Maintain the zoom on the panicle on narrow screens. Widen only
      // after the orbit, as the camera follows the stem to the ground.
      const shoot = portrait * (1 - THREE.MathUtils.smoothstep(p, 0.213, 0.36))
      const cap = 88 - 26 * shoot - 5 * opening - (5 + 23 * closeup) * macro
      fov = Math.min(fov, cap)
    }
    // Keep room on each side for the two columns of anatomy labels.
    const fit = THREE.MathUtils.smoothstep(p, PULLBACK.start, 0.946)
    const endFov = 33 + 9 * portrait
    fov = THREE.MathUtils.lerp(fov, endFov, fit)
    camera.fov = fov
    camera.updateProjectionMatrix()

    rigState.focus = eye.distanceTo(target)
    // Include the extra stand-off on narrow screens.
    rigState.pullback = p < FOLLOW_END ? 0 : THREE.MathUtils.clamp(
      Math.log(eye.z / PULLBACK.near) / Math.log(PULLBACK.far / PULLBACK.near), 0, 1
    )
  }, -1.5)

  return null
}
