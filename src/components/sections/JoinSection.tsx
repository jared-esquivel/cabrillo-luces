import { FlowLines, LightParticles } from '../graphics/Geometry'
import { RadiantStar } from '../graphics/RadiantStar'
import { OrbitalGraphic } from '../graphics/OrbitalGraphic'
import { FluidGradient } from '../graphics/FluidGradient'
import { Button } from '../ui/Button'
import { Reveal, RevealLines } from '../ui/Reveal'

export function JoinSection() {
  return (
    <section
      aria-labelledby="join-title"
      data-surface="teal"
      className="relative overflow-hidden bg-luces-teal pb-[calc(var(--wave-height)+6rem)] pt-12 text-white lg:pb-[calc(var(--wave-height)+8rem)] lg:pt-16"
    >
      {/* Organic warm light rising from the corner */}
      <div className="pointer-events-none absolute -bottom-[6%] -right-[28%] h-[60%] w-[100%] -scale-y-100 opacity-95 md:-right-[4%] md:h-[90%] md:w-[46%]">
        <FluidGradient className="h-full w-full" glow={false} />
      </div>
      <FlowLines className="pointer-events-none absolute -left-24 bottom-10 w-[60rem] max-w-none text-white/30" />
      <LightParticles className="text-white" />
      <div className="pointer-events-none absolute right-[4%] top-10 hidden w-[22rem] opacity-80 md:block">
        <OrbitalGraphic particles={false} />
      </div>

      <div className="container-luces relative">
        <RadiantStar className="mb-10 w-12 text-luces-gold" />
        <RevealLines
          id="join-title"
          className="display-hero max-w-[12ch] text-[clamp(3rem,1.4rem+6vw,6.5rem)]"
          lines={['Your future', 'belongs here.']}
        />
        <Reveal delay={0.15}>
          <p className="lede mt-8 max-w-lg text-white/90">Become part of a community that believes in your potential.</p>
        </Reveal>
        <Reveal delay={0.25} className="mt-10">
          <Button to="/join" variant="white" size="lg" magnetic>
            Join our Familia
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
