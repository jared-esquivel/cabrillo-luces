import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { pillars } from '../../data/content'
import { Arch, EngineeringGeometry } from '../graphics/Geometry'
import { RadiantStar } from '../graphics/RadiantStar'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function ImpactSection() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const rotate = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-25, 35])

  return (
    <section
      ref={ref}
      aria-labelledby="impact-title"
      data-surface="orange"
      className="relative overflow-hidden bg-luces-orange pb-24 pt-10 text-luces-midnight lg:pb-32 lg:pt-14"
    >
      <motion.div style={{ rotate }} className="pointer-events-none absolute -right-40 -top-32 w-[38rem] text-luces-midnight/[0.14] lg:-right-24">
        <EngineeringGeometry />
      </motion.div>
      <Arch className="pointer-events-none absolute -left-10 bottom-0 w-72 text-luces-gold/70 lg:w-96" />

      <div className="container-luces relative">
        <SectionHeading
          id="impact-title"
          lines={['Turning ambition', 'into action.']}
          className="max-w-4xl text-luces-midnight"
          intro="Connecting students with real opportunities beyond the classroom."
          introClassName="text-luces-midnight/85"
        />

        <ol className="mt-16 grid gap-y-14 md:grid-cols-3 md:gap-x-10 lg:mt-24 lg:gap-x-16">
          {pillars.map((p, i) => (
            <Reveal as="li" key={p.number} delay={i * 0.12} className="relative border-t-2 border-luces-midnight pt-8">
              <RadiantStar className="absolute right-0 top-7 w-7 text-luces-midnight" minor={0.5} />
              <span
                aria-hidden="true"
                className="block font-display text-[clamp(5rem,3.4rem+5vw,9rem)] font-bold leading-[0.8] tracking-[-0.06em] text-transparent [-webkit-text-stroke:2px_var(--luces-midnight)]"
              >
                {p.number}
              </span>
              <h3 className="subheading mt-8">{p.title}</h3>
              <p className="mt-4 max-w-xs text-luces-midnight/85">{p.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
