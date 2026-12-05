import type { PointerEvent } from 'react'
import { useReducedMotion, useSpring } from 'motion/react'

/** Subtle magnetic pull toward the cursor — mouse pointers only, off for reduced motion. */
export function useMagnetic(strength = 0.25) {
  const reduce = useReducedMotion()
  const x = useSpring(0, { stiffness: 220, damping: 18, mass: 0.4 })
  const y = useSpring(0, { stiffness: 220, damping: 18, mass: 0.4 })

  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== 'mouse') return
    const rect = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength)
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength)
  }

  const onPointerLeave = () => {
    x.set(0)
    y.set(0)
  }

  return { style: { x, y }, onPointerMove, onPointerLeave }
}
