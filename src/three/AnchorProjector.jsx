import { useMemo } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { CALLOUTS } from '../data/annotations'
import { anchorSpaces, anchorScreen } from '../lib/anchors'
import { rigState } from './CameraRig'
import { fadeWindow, smoothstep } from '../lib/math'
import { scroll } from '../lib/scroll'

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
    }),
    []
  )

  useFrame(({ camera, size }) => {
    const p = scroll.p
    const { v, mv } = scratch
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
      const split = c.portraitWin && w / h <= 0.93
      const win = split ? c.portraitWin : c.win
      const start = c.nutrient && compact ? 0.617 : win[0]
      // Anatomy labels stay visible once the seed is in view.
      const stage = c.group === 'shoot' && !c.variant
      const fadeIn = stage || split ? 0.008 : c.nutrient ? 0.013 : 0.016
      const fadeOut = stage || split ? 0.009 : c.nutrient ? 0.019 : 0.021
      let fade = c.group === 'grain'
        ? smoothstep(start, win[1], rigState.pullback)
        : fadeWindow(p, start, win[1], fadeIn, fadeOut)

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
      } else if (c.group === 'shoot' || c.group === 'grain') {
        // The same object matrix drives the meshes and the growth labels.
        v.copy(space.userData.anchors[c.id])
      } else {
        v.fromArray(c.local)
      }
      if (space) {
        /* the owning group may have been moved by a useFrame that ran after its
           parent's matrix was last flushed — refresh it before projecting */
        space.updateWorldMatrix(true, false)
        v.applyMatrix4(space.matrixWorld)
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
      if (c.nutrient || stage) fade *= smoothstep(8, 36, Math.min(e.x, w - e.x, e.y, h - e.y))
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
