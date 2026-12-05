import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { joinReasons } from '../data/content'
import { siteConfig } from '../data/siteConfig'
import { PageHero } from '../components/sections/PageHero'
import { WaveDivider } from '../components/graphics/WaveDivider'
import { RadiantStar } from '../components/graphics/RadiantStar'
import { FlowLines } from '../components/graphics/Geometry'
import { Button } from '../components/ui/Button'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { TextLink } from '../components/ui/TextLink'

export default function Join() {
  useDocumentMeta({
    title: 'Join our Familia',
    description: 'Become a member of LUCES, the SHPE collegiate chapter at Cabrillo College.',
  })

  const steps = [
    { title: 'Come to a meeting', body: 'Meet the familia and see what we’re building.', action: <TextLink to="/meetings" size="md">Meeting information</TextLink> },
    {
      title: 'Register as a member',
      body: siteConfig.membershipUrl ? 'Complete the short chapter membership form.' : 'The membership form will be linked here once it’s published.',
      action: siteConfig.membershipUrl ? <TextLink href={siteConfig.membershipUrl} size="md">Membership form</TextLink> : null,
    },
    { title: 'Find your spark', body: 'Join an event, take on a project or step into leadership.', action: <TextLink to="/events" size="md">Upcoming events</TextLink> },
  ]

  return (
    <>
      <PageHero
        lines={['Your future', <span key="b" className="text-luces-sunrise">belongs here.</span>]}
        intro="Become part of a community that believes in your potential."
        next="var(--luces-white)"
      >
        {siteConfig.membershipUrl ? (
          <Button href={siteConfig.membershipUrl} variant="orange" size="lg" magnetic>
            Become a member
          </Button>
        ) : (
          <Button to="/meetings" variant="orange" size="lg" magnetic>
            Come to a meeting
          </Button>
        )}
      </PageHero>

      <section aria-labelledby="why-title" className="bg-luces-white pb-24 pt-8 lg:pb-32">
        <div className="container-luces grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <SectionHeading id="why-title" lines={['Why', <span key="b" className="text-luces-orange-text">LUCES?</span>]} className="text-luces-blue" />
            </div>
          </div>
          <ul className="lg:col-span-7">
            {joinReasons.map((r, i) => (
              <Reveal as="li" key={r.title} delay={i * 0.05} className="flex gap-5 border-t border-luces-blue/15 py-8">
                <RadiantStar className="mt-1.5 h-6 w-6 shrink-0 text-luces-orange" />
                <div>
                  <h3 className="subheading text-luces-midnight">{r.title}</h3>
                  <p className="mt-3 text-luces-slate/80">{r.body}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <WaveDivider top="var(--luces-white)" bottom="var(--luces-teal)" variant="c" />

      <section aria-labelledby="steps-title" data-surface="teal" className="relative overflow-hidden bg-luces-teal pb-[calc(var(--wave-height)+6rem)] pt-8 text-white">
        <FlowLines className="pointer-events-none absolute -right-40 top-0 w-[56rem] max-w-none text-white/25" />
        <div className="container-luces relative">
          <SectionHeading id="steps-title" lines={['Three steps', 'to start.']} className="text-white" />
          <ol className="mt-14 grid gap-12 md:grid-cols-3 lg:mt-20">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 0.1} className="border-t-2 border-white/70 pt-6">
                <span aria-hidden="true" className="font-display text-7xl font-bold leading-none tracking-[-0.06em] text-luces-gold">
                  {i + 1}
                </span>
                <h3 className="subheading mt-5">{s.title}</h3>
                <p className="mt-3 text-white/85">{s.body}</p>
                {s.action && <div className="mt-5 [&_a]:text-white">{s.action}</div>}
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
