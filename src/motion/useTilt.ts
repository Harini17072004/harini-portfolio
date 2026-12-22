import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

interface TiltOptions {
  max?: number // degrees
  scale?: number
  glare?: boolean
}

/**
 * Subtle 3D tilt for pointer devices. Disabled for touch and reduced motion.
 * Uses direct DOM updates (no React state per move) to avoid rerenders.
 */
export function useTilt<T extends HTMLElement>(options: TiltOptions = {}) {
  const ref = useRef<T | null>(null)
  const reduceMotion = useReducedMotion()
  const max = options.max ?? 6
  const scale = options.scale ?? 1.01
  const glare = options.glare ?? true

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // Disable for reduced motion or coarse pointers (touch-first).
    const coarse = window.matchMedia('(pointer: coarse)').matches
    if (reduceMotion || coarse) {
      el.style.transform = ''
      el.style.removeProperty('--tilt-x')
      el.style.removeProperty('--tilt-y')
      el.style.removeProperty('--glare-x')
      el.style.removeProperty('--glare-y')
      el.style.removeProperty('--glare-o')
      return
    }

    let raf = 0
    const onEnter = () => {
      el.style.transition = 'transform 120ms ease-out'
      el.style.willChange = 'transform'
    }
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return
      const rect = el.getBoundingClientRect()
      const px = (e.clientX - rect.left) / rect.width
      const py = (e.clientY - rect.top) / rect.height
      const rx = (0.5 - py) * max * 2
      const ry = (px - 0.5) * max * 2
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        el.style.transition = 'transform 80ms ease-out'
        el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(${scale})`
        if (glare) {
          el.style.setProperty('--glare-x', `${(px * 100).toFixed(1)}%`)
          el.style.setProperty('--glare-y', `${(py * 100).toFixed(1)}%`)
          el.style.setProperty('--glare-o', '1')
        }
      })
    }
    const onLeave = () => {
      cancelAnimationFrame(raf)
      el.style.transition = 'transform 220ms ease-out'
      el.style.transform = ''
      el.style.setProperty('--glare-o', '0')
    }

    el.addEventListener('pointerenter', onEnter)
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      el.removeEventListener('pointerenter', onEnter)
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
      el.style.transform = ''
      el.style.willChange = ''
    }
  }, [reduceMotion, max, scale, glare])

  return ref
}
