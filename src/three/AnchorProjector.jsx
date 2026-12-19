import { useMemo } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { CALLOUTS } from '../data/annotations'
import { anchorSpaces, anchorScreen } from '../lib/anchors'
import { fadeWindow, smoothstep } from '../lib/math'
import { scroll } from '../lib/scroll'
import { envU } from '../lib/env'
import { plantU } from './materials'

/**
 * The bridge between the 3D world and the DOM callout layer: every frame each
 * annotation anchor is projected to CSS pixels and written into `anchorScreen`.
 * Nothing here touches React state — the SVG layer reads the same objects in its
 * after-render callback, so labels track the plant without a React render.
 *
 * Entries are resolved out of the shared map each frame rather than cached here,
 * so a remount (React's development double-mount included) can never leave the
 * DOM layer reading objects nobody writes to any more.
 */
export default function AnchorProjector({ roots }) {
  const scratch = useMemo(
    () => ({
      v: new THREE.Vector3(),
      mv: new THREE.Vector3(),
      cam: new THREE.Vector3(),
      inv: new THREE.Matrix4(),
    }),
    []
  )

  useFrame(({ camera, size }) => {
    const p = scroll.p
    const { v, mv, cam, inv } = scratch
    const w = size.width
    const h = size.height
    const compact = w <= 900 || w / h <= 1.2
    // CameraRig has just moved. Project against this frame's view, even
    // before the renderer refreshes the camera matrix on a fast scroll.
    camera.updateWorldMatrix(true, false)

    for (let i = 0; i < CALLOUTS.length; i++) {
      const c = CALLOUTS[i]
      let e = anchorScreen.get(c.id)
      if (!e) {
        e = { x: 0, y: 0, fade: 0, front: false, depth: 0 }
        anchorScreen.set(c.id, e)
      }
      const start = c.nutrient && compact ? 0.617 : c.win[0]
      let fade = fadeWindow(p, start, c.win[1], c.nutrient ? 0.013 : 0.02, c.nutrient ? 0.019 : 0.026)

      // Keep the helix clear of floating labels on narrow screens.
      if (c.group === 'dna') fade *= w > 1100 ? 0.62 : 0
      if (fade < 0.002) {
        e.fade = 0
        e.front = false
        continue
      }

      const space = c.group === 'world' ? null : anchorSpaces[c.group]
      if (c.group !== 'world' && !space) {
        e.fade = 0
        e.front = false
        continue
      }

      if (c.nutrient) {
        const { root, at } = c.nutrient
        roots.primaries[root].getPointAt(at, v)
      } else if (c.group === 'plant') {
        // Mirror WIND_BEND and the aerial group's growth at the tracked node.
        v.copy(space.userData.anchors[c.id])
        const t = envU.uTime.value
        const sway = Math.sin(t * 1.05 + v.y * 0.85) * 0.6 + Math.sin(t * 1.92 + v.y * 1.7) * 0.25
        const d = sway * v.y * v.y * 0.3 * plantU.uWind.value
        v.x += 0.92 * d
        v.z += 0.44 * d
        v.y *= 1 + 0.082 * plantU.uMature.value
      } else {
        v.fromArray(c.local)
      }
      if (space) {
        /* the owning group may have been moved by a useFrame that ran after its
           parent's matrix was last flushed — refresh it before projecting */
        space.updateWorldMatrix(true, false)
        v.applyMatrix4(space.matrixWorld)

        if (c.hideBehind) {
          inv.copy(space.matrixWorld).invert()
          cam.copy(camera.position).applyMatrix4(inv)
          const la = Math.hypot(c.local[0], c.local[2])
          const lc = Math.hypot(cam.x, cam.z)
          if (la > 1e-4 && lc > 1e-4) {
            const cos = (c.local[0] * cam.x + c.local[2] * cam.z) / (la * lc)
            fade *= smoothstep(-0.12, 0.3, cos)
          }
        }
      }

      mv.copy(v).applyMatrix4(camera.matrixWorldInverse)
      const dist = -mv.z
      if (dist < 0.04) {
        e.fade = 0
        e.front = false
        continue
      }

      v.project(camera)
      e.x = (v.x * 0.5 + 0.5) * w
      e.y = (-v.y * 0.5 + 0.5) * h
      e.depth = dist
      // Offscreen molecular labels must not clamp onto the header or footer.
      if (c.group === 'dna') {
        fade *= smoothstep(0.08, 0.22, Math.min(e.y / h, 1 - e.y / h))
      }
      // The camera can still be returning from a deep zoom on reverse scroll.
      if (c.nutrient) fade *= smoothstep(8, 36, Math.min(e.x, w - e.x, e.y, h - e.y))
      e.fade = fade
      /* a little slack outside the viewport so leaders can still swing in */
      e.front =
        fade > 0.004 &&
        e.x > -w * 0.35 &&
        e.x < w * 1.35 &&
        e.y > -h * 0.3 &&
        e.y < h * 1.3
    }
  })

  return null
}
