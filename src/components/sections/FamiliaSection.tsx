import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { RadiantStar } from '../graphics/RadiantStar'
import { ImagePlaceholder } from '../ui/ImagePlaceholder'
import { MaskReveal, Reveal, RevealLines } from '../ui/Reveal'
import { TextLink } from '../ui/TextLink'

export function FamiliaSection() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const orbitY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [60, -60])
  const starRotate = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-20, 40])

  return (
    <section aria-labelledby="familia-title" className="relative overflow-hidden bg-luces-white pb-20 lg:pb-28">
      <div className="container-luces grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="relative z-10 lg:col-span-5">
          <RevealLines
            id="familia-title"
            className="display-section"
            lines={[
              <span key="a" className="text-luces-blue">More than a chapter.</span>,
              <span key="b" className="text-luces-orange-text">A Familia.</span>,
            ]}
          />
          <Reveal delay={0.15}>
            <p className="lede mt-7 max-w-md text-luces-slate/80">
              We’re building a community where aspiring STEM professionals can discover their potential, support one another and create meaningful opportunities.
            </p>
          </Reveal>
          <Reveal delay={0.25} className="mt-10">
            <TextLink to="/about">Get to know us</TextLink>
          </Reveal>
        </div>

        <div ref={ref} className="relative lg:col-span-7 lg:pl-10">
          <motion.svg
            style={{ y: orbitY }}
            viewBox="0 0 600 600"
            aria-hidden="true"
            className="pointer-events-none absolute -right-[18%] -top-[16%] w-[78%] text-luces-blue/25"
          >
            <circle cx="300" cy="300" r="290" fill="none" stroke="currentColor" strokeWidth="1.2" />
            <circle cx="300" cy="300" r="220" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 9" />
            <circle cx="590" cy="300" r="6" fill="var(--luces-orange)" />
          </motion.svg>

          <MaskReveal className="relative">
            <ImagePlaceholder
              src="/images/community/luces-familia.jpg"
              alt="LUCES members smiling together at the SHPE 2026 National Convention"
              tone="coastal"
              className="organic-mask aspect-[5/4] w-full"
            />
          </MaskReveal>

          <motion.div style={{ rotate: starRotate }} className="absolute -left-4 bottom-[8%] w-14 text-luces-orange sm:-left-8 sm:w-20">
            <RadiantStar />
          </motion.div>
          <RadiantStar className="absolute right-[6%] top-[-4%] w-7 text-luces-teal" />
        </div>
      </div>
    </section>
  )
}
