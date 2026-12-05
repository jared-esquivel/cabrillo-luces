import { useId } from 'react'
import { motion, useReducedMotion } from 'motion/react'

/* Variations of the signature LUCES silhouette — identical command structure so they can morph. */
const SHAPES = [
  'M470 -20 C290 80 710 90 540 190 S380 300 550 350 S750 270 780 350 L780 -20Z',
  'M492 -20 C318 72 690 112 528 202 S398 288 562 338 S742 292 780 330 L780 -20Z',
  'M452 -20 C276 96 722 78 552 178 S366 316 538 362 S762 258 780 364 L780 -20Z',
]

const STRANDS = [
  'M522 -20 C360 82 744 102 590 204 S444 300 604 338',
  'M566 -20 C420 74 760 120 636 214 S500 296 650 326',
]

interface FluidGradientProps {
  className?: string
  /** Turn off the blurred glow layer (cheaper, for small placements). */
  glow?: boolean
}

/**
 * Flowing spectrum light form. Morphs slowly (≈14s cycle) and is static under reduced motion.
 * Render inside a positioned container; the shape bleeds past the top and right edges.
 */
export function FluidGradient({ className = '', glow = true }: FluidGradientProps) {
  const reduce = useReducedMotion()
  const id = useId().replace(/:/g, '')
  const morph = reduce
    ? undefined
    : { d: [SHAPES[0], SHAPES[1], SHAPES[2], SHAPES[0]] }
  const morphTransition = { duration: 14, ease: 'easeInOut' as const, repeat: Infinity }

  return (
    <svg
      viewBox="330 -30 450 420"
      preserveAspectRatio="xMaxYMin meet"
      className={className}
      aria-hidden="true"
      focusable="false"
      overflow="visible"
    >
      <defs>
        <motion.linearGradient
          id={`${id}-spectrum`}
          x1="0"
          y1="1"
          x2="1"
          y2="0"
          initial={{ gradientTransform: 'rotate(0 0.5 0.5)' }}
          animate={
            reduce
              ? undefined
              : { gradientTransform: ['rotate(0 0.5 0.5)', 'rotate(16 0.5 0.5)', 'rotate(-12 0.5 0.5)', 'rotate(0 0.5 0.5)'] }
          }
          transition={{ duration: 11, ease: 'easeInOut', repeat: Infinity }}
        >
          <stop offset="0%" stopColor="#007F86" />
          <stop offset="45%" stopColor="#2358A4" />
          <stop offset="78%" stopColor="#E45D36" />
          <stop offset="100%" stopColor="#FFAA52" />
        </motion.linearGradient>
        <filter id={`${id}-blur`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="26" />
        </filter>
      </defs>

      {glow && (
        <motion.path
          d={SHAPES[0]}
          animate={morph}
          transition={{ ...morphTransition, delay: 0.6 }}
          fill={`url(#${id}-spectrum)`}
          opacity="0.55"
          filter={`url(#${id}-blur)`}
          transform="translate(-18 14)"
        />
      )}
      <motion.path d={SHAPES[0]} animate={morph} transition={morphTransition} fill={`url(#${id}-spectrum)`} />

      {STRANDS.map((d, i) => (
        <motion.path
          key={d}
          d={d}
          fill="none"
          stroke="#FFFFFF"
          strokeOpacity={0.28 - i * 0.08}
          strokeWidth="1.2"
          strokeLinecap="round"
          initial={reduce ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.4, delay: 0.4 + i * 0.3, ease: [0.22, 1, 0.36, 1] }}
        />
      ))}
    </svg>
  )
}
