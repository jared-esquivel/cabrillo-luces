import { Link } from 'react-router-dom'
import type { LucesEvent } from '../../types'
import { getPastEvents } from '../../data/events'
import { formatShortDate } from '../../utils/date'
import { RadiantStar } from '../graphics/RadiantStar'
import { Arrow } from '../ui/Arrow'
import { ImagePlaceholder } from '../ui/ImagePlaceholder'
import { MaskReveal, Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { TextLink } from '../ui/TextLink'

/* Intentional variation: each slot has its own proportion and offset. */
const LAYOUTS = [
  { wrap: 'lg:col-span-7', image: 'aspect-[4/3] rounded-[32px] lg:rounded-[44px]', tone: 'coastal' as const },
  { wrap: 'lg:col-span-5 lg:mt-48', image: 'aspect-[4/5] rounded-[32px] rounded-tl-[120px]', tone: 'sunrise' as const },
  { wrap: 'lg:col-span-8 lg:col-start-3 lg:mt-6', image: 'aspect-[16/9] rounded-[32px] rounded-br-[120px]', tone: 'midnight' as const },
]

function Experience({ event, index }: { event: LucesEvent; index: number }) {
  const layout = LAYOUTS[index % LAYOUTS.length]
  const date = formatShortDate(event.date)
  return (
    <Reveal as="article" className={`group relative ${layout.wrap}`}>
      <MaskReveal>
        <ImagePlaceholder
          src={event.image}
          alt={event.imageAlt ?? event.title}
          tone={layout.tone}
          className={layout.image}
          position={event.imagePosition}
          imgClassName="group-hover:scale-[1.04]"
        />
      </MaskReveal>
      <div className="mt-6 flex items-start justify-between gap-6">
        <div>
          <p className="text-sm font-semibold text-luces-orange-ink">
            {event.theme ?? event.category}
            {date && <span className="text-luces-slate/60"> · {date}</span>}
          </p>
          <h3 className="mt-2 font-display text-[clamp(1.6rem,1.2rem+1.4vw,2.4rem)] font-semibold leading-tight tracking-[-0.03em] text-luces-midnight">
            <Link to={`/events/${event.slug}`} className="after:absolute after:inset-0 after:content-['']">
              <span className="link-underline">{event.title}</span>
            </Link>
          </h3>
          <p className="mt-3 max-w-md text-luces-slate/75">{event.description}</p>
        </div>
        <span className="mt-1 grid h-12 w-12 shrink-0 place-items-center rounded-full bg-luces-blue text-white transition-colors duration-300 group-hover:bg-luces-orange group-hover:text-luces-midnight">
          <Arrow />
        </span>
      </div>
    </Reveal>
  )
}

export function PastExperiences() {
  const past = getPastEvents().slice(0, 3)

  return (
    <section aria-labelledby="experiences-title" className="relative overflow-hidden bg-luces-white pb-24 pt-10 lg:pb-32 lg:pt-14">
      <RadiantStar className="pointer-events-none absolute right-[8%] top-24 hidden w-16 text-luces-orange lg:block" />
      <div className="container-luces">
        <div className="max-w-3xl">
          <SectionHeading id="experiences-title" lines={['Experiences that', 'shape futures.']} className="text-luces-blue" />
        </div>

        <div className="mt-14 grid gap-16 lg:mt-20 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-20">
          {past.map((event, i) => (
            <Experience key={event.id} event={event} index={i} />
          ))}
        </div>

        <Reveal className="mt-16 border-t border-luces-blue/15 pt-8">
          <TextLink to="/impact">Explore our impact</TextLink>
        </Reveal>
      </div>
    </section>
  )
}
