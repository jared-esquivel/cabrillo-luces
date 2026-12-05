import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { partnershipOpportunities } from '../data/content'
import { siteConfig } from '../data/siteConfig'
import { PageHero } from '../components/sections/PageHero'
import { WaveDivider } from '../components/graphics/WaveDivider'
import { FlowLines } from '../components/graphics/Geometry'
import { RadiantStar } from '../components/graphics/RadiantStar'
import { Button } from '../components/ui/Button'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'

export default function Partnerships() {
  useDocumentMeta({
    title: 'Partner With Us',
    description: 'Collaborate with LUCES at Cabrillo College through industry panels, workshops, tours, mentorship and SHPE interchapter events.',
  })

  const email = siteConfig.partnershipsEmail ?? siteConfig.contactEmail

  return (
    <>
      <PageHero
        lines={['Build the future', 'with us.']}
        intro="We welcome industry professionals, companies and fellow SHPE chapters who want to open doors for Cabrillo students in engineering and science."
      />

      <section aria-labelledby="ways-title" className="bg-luces-white pb-24 pt-8 lg:pb-32">
        <div className="container-luces">
          <SectionHeading id="ways-title" lines={['Ways to', 'collaborate.']} className="text-luces-blue" />
          <ol className="mt-14 grid gap-x-12 md:grid-cols-2 lg:mt-20">
            {partnershipOpportunities.map((item, i) => (
              <Reveal as="li" key={item.title} delay={(i % 2) * 0.08} className="group grid grid-cols-[3rem_1fr] gap-4 border-t border-luces-blue/15 py-8">
                <span aria-hidden="true" className="font-display text-lg font-semibold text-luces-orange-ink">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-luces-midnight lg:text-[1.75rem]">{item.title}</h3>
                  <p className="mt-2 max-w-md text-luces-slate/80">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <WaveDivider top="var(--luces-white)" bottom="var(--luces-blue)" variant="a" accent="var(--luces-sunrise)" />

      <section aria-labelledby="start-title" data-surface="dark" className="relative overflow-hidden bg-luces-blue pb-[calc(var(--wave-height)+6rem)] pt-8 text-white">
        <FlowLines className="pointer-events-none absolute -right-40 bottom-0 w-[56rem] max-w-none text-luces-sunrise/30" />
        <RadiantStar className="pointer-events-none absolute left-[60%] top-10 w-12 text-luces-gold" />
        <div className="container-luces relative grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeading
              id="start-title"
              lines={['Let’s start', 'a conversation.']}
              className="text-white"
              intro="Tell us what you have in mind — a talk, a tour, a workshop or something new. Our officers will follow up to shape it together."
              introClassName="text-white/85"
            />
          </div>
          <Reveal className="lg:col-span-5 lg:justify-self-end">
            {email ? (
              <Button href={`mailto:${email}`} variant="orange" size="lg">
                Email the chapter
              </Button>
            ) : (
              <div className="max-w-sm">
                <Button to="/contact" variant="orange" size="lg">
                  Contact options
                </Button>
                <p className="mt-4 text-sm text-white/75">A dedicated partnerships contact will be listed once confirmed.</p>
              </div>
            )}
          </Reveal>
        </div>
        <p className="container-luces relative mt-16 text-sm text-white/70">
          LUCES lists organizations as partners or sponsors only after a collaboration is confirmed.
        </p>
      </section>
    </>
  )
}
