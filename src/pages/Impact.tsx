import { Link } from 'react-router-dom'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { pillars } from '../data/content'
import { getPastEvents } from '../data/events'
import { formatShortDate } from '../utils/date'
import { PageHero } from '../components/sections/PageHero'
import { JoinSection } from '../components/sections/JoinSection'
import { WaveDivider } from '../components/graphics/WaveDivider'
import { RadiantStar } from '../components/graphics/RadiantStar'
import { ImagePlaceholder } from '../components/ui/ImagePlaceholder'
import { MaskReveal, Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Arrow } from '../components/ui/Arrow'

export default function Impact() {
  useDocumentMeta({
    title: 'Our Impact',
    description: 'Stories from LUCES events, industry connections and student experiences at Cabrillo College.',
  })

  const past = getPastEvents()

  return (
    <>
      <PageHero
        lines={['Experiences that', 'shape futures.']}
        intro="Every tour, panel and workshop is a chance for a student to see what’s possible. These are the moments that make up our story."
        next="var(--luces-orange)"
        variant="a"
      />

      <section aria-labelledby="pillars-title" data-surface="orange" className="bg-luces-orange pb-24 pt-6 text-luces-midnight lg:pb-32">
        <div className="container-luces">
          <h2 id="pillars-title" className="sr-only">
            How we create impact
          </h2>
          <ol className="grid gap-y-12 md:grid-cols-3 md:gap-x-12">
            {pillars.map((p, i) => (
              <Reveal as="li" key={p.number} delay={i * 0.1} className="border-t-2 border-luces-midnight pt-6">
                <span aria-hidden="true" className="font-display text-6xl font-bold tracking-[-0.05em] text-transparent [-webkit-text-stroke:1.5px_var(--luces-midnight)]">
                  {p.number}
                </span>
                <h3 className="subheading mt-5">{p.title}</h3>
                <p className="mt-3 text-luces-midnight/85">{p.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <WaveDivider top="var(--luces-orange)" bottom="var(--luces-white)" variant="b" />

      <section aria-labelledby="timeline-title" className="bg-luces-white pb-28 pt-8 lg:pb-36">
        <div className="container-luces">
          <SectionHeading
            id="timeline-title"
            lines={['Moments along', 'the way.']}
            className="text-luces-blue"
            intro="A growing timeline of chapter experiences. Dates, photos and recaps are added as officers publish them."
            introClassName="text-luces-slate/80"
          />

          <ol className="relative mt-16 lg:mt-24">
            <span aria-hidden="true" className="absolute bottom-0 left-[11px] top-0 w-px bg-gradient-to-b from-luces-teal via-luces-electric to-luces-orange lg:left-1/2" />
            {past.map((event, i) => {
              const right = i % 2 === 1
              const date = formatShortDate(event.date)
              return (
                <li key={event.id} className="relative grid gap-6 pb-16 pl-12 lg:grid-cols-2 lg:gap-16 lg:pl-0">
                  <span aria-hidden="true" className="absolute left-0 top-2 grid h-6 w-6 place-items-center rounded-full bg-luces-white lg:left-1/2 lg:-translate-x-1/2">
                    <RadiantStar className="h-6 w-6 text-luces-orange" />
                  </span>
                  <Reveal className={right ? 'lg:col-start-2' : 'lg:text-right'}>
                    <p className="text-sm font-semibold text-luces-orange-ink">{date ?? 'Date to be added'}</p>
                    <h3 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-luces-midnight">
                      <Link to={`/events/${event.slug}`} className="group inline-flex items-center gap-2">
                        <span className="link-underline">{event.title}</span>
                        <Arrow className="h-6 w-6" />
                      </Link>
                    </h3>
                    <p className="mt-1 text-sm text-luces-slate/60">{event.theme ?? event.category}</p>
                    <p className={`mt-3 max-w-md text-luces-slate/80 ${right ? '' : 'lg:ml-auto'}`}>{event.description}</p>
                  </Reveal>
                  <MaskReveal className={right ? 'lg:col-start-1 lg:row-start-1' : ''}>
                    <ImagePlaceholder
                      src={event.image}
                      alt={event.imageAlt ?? event.title}
                      tone={i % 2 ? 'sunrise' : 'coastal'}
                      className="aspect-[16/10] rounded-[28px]"
                    />
                  </MaskReveal>
                </li>
              )
            })}
          </ol>

          <Reveal className="relative overflow-hidden rounded-[36px] bg-luces-blue p-8 text-white sm:p-12 lg:p-16" >
            <div data-surface="dark">
              <RadiantStar className="pointer-events-none absolute -right-8 -top-8 w-48 text-white/10" />
              <h2 className="subheading max-w-2xl">Student stories are coming.</h2>
              <p className="mt-4 max-w-2xl text-white/80">
                We’ll share reflections from members in their own words — with their permission — as the chapter collects them.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <WaveDivider top="var(--luces-white)" bottom="var(--luces-teal)" variant="c" flip />
      <JoinSection />
    </>
  )
}
