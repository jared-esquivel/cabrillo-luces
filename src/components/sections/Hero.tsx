import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { FluidGradient } from '../graphics/FluidGradient'
import { OrbitalGraphic } from '../graphics/OrbitalGraphic'
import { WaveEdge } from '../graphics/WaveDivider'
import { LightParticles } from '../graphics/Geometry'
import { Button } from '../ui/Button'
import { TextLink } from '../ui/TextLink'
import { RevealLines } from '../ui/Reveal'
import { asset } from '../../utils/asset'

export function Hero() {
  const reduce = useReducedMotion()
  const { scrollY } = useScroll()
  const shapeY = useTransform(scrollY, [0, 800], [0, reduce ? 0 : 90])
  const orbitY = useTransform(scrollY, [0, 800], [0, reduce ? 0 : 150])

  return (
    <section
      aria-labelledby="hero-title"
      data-surface="dark"
      className="relative isolate flex min-h-[max(680px,100svh)] flex-col overflow-hidden text-white md:min-h-[clamp(680px,92svh,1000px)]"
      style={{ background: 'var(--gradient-midnight)' }}
    >
      {/* Flowing spectrum light */}
      <motion.div
        style={{ y: shapeY }}
        className="pointer-events-none absolute -right-[38%] -top-[4%] h-[58%] w-[150%] sm:-right-[20%] sm:w-[110%] md:-right-[6%] md:-top-[8%] md:h-[112%] md:w-[66%] lg:w-[60%]"
      >
        <div className="float-slow h-full w-full">
          <FluidGradient className="h-full w-full" />
        </div>
      </motion.div>

      {/* Readability scrim for the headline on small screens */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] md:hidden"
        style={{ background: 'linear-gradient(to top, rgba(7,28,56,0.95) 35%, rgba(7,28,56,0))' }}
      />

      <LightParticles className="text-white/80" />

      {/* LUCES logo inside the radiant orbits */}
      <motion.div
        style={{ y: orbitY }}
        className="pointer-events-none absolute right-[-6%] top-[8%] w-[min(72vw,320px)] md:right-[10%] md:top-1/2 md:w-[clamp(300px,32vw,500px)] md:-translate-y-1/2"
      >
        <OrbitalGraphic className="h-auto w-full" star={false} />
        <div className="absolute left-1/2 top-1/2 grid aspect-square w-[64%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white shadow-[0_0_0_10px_rgba(255,255,255,0.08),0_0_80px_rgba(255,170,82,0.45)]">
          <img
            src={asset('/images/branding/luces-logo.png')}
            alt="LUCES logo"
            width={800}
            height={800}
            fetchPriority="high"
            className="w-[86%]"
          />
        </div>
      </motion.div>

      <div className="container-luces relative z-10 flex flex-1 flex-col justify-end pb-[calc(var(--wave-height)+3.5rem)] pt-36 md:justify-center md:pb-[calc(var(--wave-height)+2rem)]">
        <RevealLines
          as="h1"
          id="hero-title"
          immediate
          delay={0.15}
          className="display-hero"
          lines={[
            'The future',
            'is brighter',
            <span key="together" className="text-luces-sunrise">
              together.
            </span>,
          ]}
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mt-7 text-lg font-medium text-white/85 lg:mt-9 lg:text-xl">Community. Innovation. Opportunity.</p>
          <div className="mt-9 flex flex-wrap items-center gap-x-9 gap-y-5 lg:mt-11">
            <Button to="/events" variant="orange" size="lg" magnetic>
              Explore Events
            </Button>
            <TextLink to="/about" tone="light">
              Meet our Familia
            </TextLink>
          </div>
        </motion.div>
      </div>

      <WaveEdge fill="var(--luces-white)" variant="a" accent="var(--luces-sunrise)" className="absolute inset-x-0 bottom-[-1px] z-10" />
    </section>
  )
}
