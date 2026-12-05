import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'

const EASE = [0.22, 1, 0.36, 1] as const

const blocks = {
  div: motion.div,
  li: motion.li,
  article: motion.article,
  section: motion.section,
} as const

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  as?: keyof typeof blocks
  y?: number
}

/** Fade-and-rise entrance when the element enters the viewport. */
export function Reveal({ children, className, delay = 0, as = 'div', y = 28 }: RevealProps) {
  const Tag = blocks[as]
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.85, ease: EASE, delay }}
    >
      {children}
    </Tag>
  )
}

const headings = {
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  p: motion.p,
} as const

interface RevealLinesProps {
  lines: ReactNode[]
  as?: keyof typeof headings
  className?: string
  id?: string
  delay?: number
  /** Animate on mount instead of on scroll (for above-the-fold heroes). */
  immediate?: boolean
}

/** Headline whose lines rise from behind a mask, staggered. */
export function RevealLines({ lines, as = 'h2', className, id, delay = 0, immediate = false }: RevealLinesProps) {
  const Tag = headings[as]
  const trigger = immediate
    ? { animate: 'show' as const }
    : { whileInView: 'show' as const, viewport: { once: true, amount: 0.4 } }

  return (
    <Tag
      id={id}
      className={className}
      initial="hidden"
      {...trigger}
      transition={{ staggerChildren: 0.09, delayChildren: delay }}
    >
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
          <motion.span
            className="block"
            variants={{
              hidden: { y: '108%' },
              show: { y: '0%', transition: { duration: 0.95, ease: EASE } },
            }}
          >
            {line}
          </motion.span>
          {/* Keeps words separated in the accessible name; collapses visually. */}
          {i < lines.length - 1 && ' '}
        </span>
      ))}
    </Tag>
  )
}

interface MaskRevealProps {
  children: ReactNode
  className?: string
  delay?: number
}

/** Image reveal: an inset mask opens outward with a gentle settle. */
export function MaskReveal({ children, className, delay = 0 }: MaskRevealProps) {
  const reduce = useReducedMotion()
  if (reduce) return <div className={className}>{children}</div>
  return (
    <motion.div
      className={className}
      initial={{ clipPath: 'inset(10% 8% 10% 8% round 40px)', opacity: 0.4 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 0px)', opacity: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 1.2, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  )
}
