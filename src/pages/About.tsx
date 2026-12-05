import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { chapterMission, shpeMission, values } from '../data/content'
import { siteConfig } from '../data/siteConfig'
import { PageHero } from '../components/sections/PageHero'
import { JoinSection } from '../components/sections/JoinSection'
import { WaveDivider } from '../components/graphics/WaveDivider'
import { RadiantStar } from '../components/graphics/RadiantStar'
import { FlowLines } from '../components/graphics/Geometry'
import { ImagePlaceholder } from '../components/ui/ImagePlaceholder'
import { MaskReveal, Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { TextLink } from '../components/ui/TextLink'
import { Button } from '../components/ui/Button'
import { asset } from '../utils/asset'

export default function About() {
  useDocumentMeta({
    title: 'About',
    description: 'Who we are: LUCES is a SHPE collegiate chapter at Cabrillo College, building a familia of students in engineering and science.',
  })

  return (
    <>
      <PageHero
        lines={['More than', 'a chapter.']}
        intro="LUCES — Latinx United at Cabrillo in Engineering & Science — means “lights.” We exist so more students can see a future for themselves in STEM, and reach it together."
      />

      {/* Purpose */}
      <section aria-labelledby="purpose-title" className="bg-luces-white pb-24 pt-8 lg:pb-32">
        <div className="container-luces grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <SectionHeading
              id="purpose-title"
              lines={[<span key="a" className="text-luces-blue">Light is better</span>, <span key="b" className="text-luces-orange-text">shared.</span>]}
              intro="We bring students together around a simple idea: opportunity grows when we open doors for each other. Through community, industry connections and leadership, LUCES helps Cabrillo students turn curiosity into careers."
              introClassName="text-luces-slate/80"
            />
          </div>
          <div className="relative lg:col-span-6">
            <MaskReveal>
              <ImagePlaceholder
                src="/images/community/luces-familia.jpg"
                alt="LUCES members smiling together at the SHPE 2026 National Convention"
                tone="spectrum"
                className="organic-mask aspect-[4/3]"
              />
            </MaskReveal>
            <RadiantStar className="absolute -bottom-6 -left-4 w-16 text-luces-orange" />
          </div>
        </div>
      </section>

      {/* Mission */}
      <section aria-labelledby="mission-title" className="bg-luces-white pb-24 lg:pb-32">
        <div className="container-luces">
          <Reveal className="relative border-t border-luces-blue/15 pt-12 lg:grid lg:grid-cols-12 lg:gap-12 lg:pt-16">
            <h2 id="mission-title" className="subheading text-luces-orange-text lg:col-span-3">
              Our mission
            </h2>
            <blockquote className="mt-6 lg:col-span-9 lg:mt-0">
              <p className="font-display text-[clamp(1.75rem,1.2rem+2.2vw,3.25rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-luces-blue">
                “{chapterMission}”
              </p>
            </blockquote>
            <RadiantStar className="absolute -top-4 right-0 w-8 text-luces-orange" />
          </Reveal>
        </div>
      </section>

      <WaveDivider top="var(--luces-white)" bottom="var(--luces-blue)" variant="a" accent="var(--luces-sunrise)" />

      {/* SHPE affiliation */}
      <section aria-labelledby="shpe-title" data-surface="dark" className="relative overflow-hidden bg-luces-blue pb-24 pt-8 text-white lg:pb-32">
        <FlowLines className="pointer-events-none absolute -right-32 top-0 w-[50rem] max-w-none text-luces-sunrise/30" />
        <div className="container-luces relative grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading id="shpe-title" lines={['Part of the', 'SHPE familia.']} className="text-white" />
            <Reveal delay={0.15} className="mt-10 inline-block rounded-2xl bg-white px-6 py-5">
              <img src={asset('/images/branding/shpe-logo.png')} alt="SHPE — Leading Hispanics in STEM" width={986} height={311} loading="lazy" className="h-14 w-auto sm:h-16" />
            </Reveal>
          </div>
          <Reveal className="lg:col-span-5 lg:col-start-8 lg:pt-4">
            <p className="lede text-white/85">
              LUCES is a collegiate chapter of SHPE, the Society of Hispanic Professional Engineers.
            </p>
            <figure className="mt-7 border-l-2 border-luces-sunrise pl-6">
              <blockquote className="text-white/90">“{shpeMission}”</blockquote>
              <figcaption className="mt-3 text-sm text-white/70">SHPE’s mission</figcaption>
            </figure>
            <div className="mt-9">
              <TextLink href={siteConfig.shpeUrl} tone="light">
                Visit SHPE
              </TextLink>
            </div>
          </Reveal>
        </div>
      </section>

      <WaveDivider top="var(--luces-blue)" bottom="var(--luces-white)" variant="c" />

      {/* Values */}
      <section aria-labelledby="values-title" className="bg-luces-white pb-24 pt-8 lg:pb-32">
        <div className="container-luces">
          <SectionHeading id="values-title" lines={['What guides us.']} className="text-luces-blue" />
          <ol className="mt-14 lg:mt-20">
            {values.map((v, i) => (
              <Reveal
                as="li"
                key={v.title}
                delay={i * 0.06}
                className="grid gap-3 border-t border-luces-blue/15 py-8 md:grid-cols-12 md:items-baseline md:gap-8 lg:py-10"
              >
                <span aria-hidden="true" className="font-display text-lg font-semibold text-luces-orange-ink md:col-span-1">
                  0{i + 1}
                </span>
                <h3 className="font-display text-[clamp(2rem,1.4rem+2.4vw,3.5rem)] font-bold leading-none tracking-[-0.04em] text-luces-midnight md:col-span-5">
                  {v.title}
                </h3>
                <p className="lede text-luces-slate/80 md:col-span-6">{v.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* History placeholder */}
      <section aria-labelledby="story-title" className="bg-luces-white pb-28 lg:pb-36">
        <div className="container-luces">
          <div className="relative overflow-hidden rounded-[36px] p-8 text-white sm:p-12 lg:p-16" style={{ background: 'var(--gradient-coastal)' }} data-surface="teal">
            <RadiantStar className="pointer-events-none absolute -right-10 -top-10 w-64 text-white/10" />
            <div className="relative grid gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <h2 id="story-title" className="display-section">Our story is still being written.</h2>
                <p className="lede mt-6 max-w-xl text-white/85">
                  The chapter’s verified history — how LUCES began, the students who started it and the milestones along the way — will be shared here.
                </p>
              </div>
              <div className="flex flex-wrap gap-4 lg:col-span-5 lg:justify-end">
                <Button to="/leadership" variant="white">
                  Meet the board
                </Button>
                <Button to="/impact" variant="outline-light">
                  Our impact
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <WaveDivider top="var(--luces-white)" bottom="var(--luces-teal)" variant="b" flip />
      <JoinSection />
    </>
  )
}
