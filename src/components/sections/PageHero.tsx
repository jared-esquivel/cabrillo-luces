import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { FluidGradient } from '../graphics/FluidGradient'
import { OrbitalGraphic } from '../graphics/OrbitalGraphic'
import { WaveEdge } from '../graphics/WaveDivider'
import type { WaveVariant } from '../graphics/WaveDivider'
import { RevealLines } from '../ui/Reveal'

interface PageHeroProps {
  lines: ReactNode[]
  intro?: ReactNode
  children?: ReactNode
  /** Color of the section that follows (the wave fills with it). */
  next?: string
  variant?: WaveVariant
}

/** Interior page hero: midnight field, a smaller light form, and a wave into the page. */
export function PageHero({ lines, intro, children, next = 'var(--luces-white)', variant = 'b' }: PageHeroProps) {
  return (
    <section
      data-surface="dark"
      className="relative isolate overflow-hidden text-white"
      style={{ background: 'var(--gradient-midnight)' }}
    >
      <div className="pointer-events-none absolute -right-[45%] -top-[10%] h-[70%] w-[130%] opacity-90 sm:-right-[20%] sm:w-[80%] md:-right-[8%] md:h-[115%] md:w-[48%]">
        <FluidGradient className="h-full w-full" glow={false} />
      </div>
      <div className="pointer-events-none absolute right-[6%] top-1/2 hidden w-[clamp(200px,20vw,320px)] -translate-y-1/3 lg:block">
        <OrbitalGraphic />
      </div>

      <div className="container-luces relative z-10 pb-[calc(var(--wave-height)+3rem)] pt-40 sm:pt-44 lg:pb-[calc(var(--wave-height)+4rem)] lg:pt-52">
        <RevealLines as="h1" immediate delay={0.1} className="display-page max-w-[14ch]" lines={lines} />
        {intro && (
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="lede mt-7 max-w-xl text-white/85"
          >
            {intro}
          </motion.p>
        )}
        {children && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9"
          >
            {children}
          </motion.div>
        )}
      </div>

      <WaveEdge fill={next} variant={variant} className="absolute inset-x-0 bottom-[-1px] z-10" />
    </section>
  )
}
