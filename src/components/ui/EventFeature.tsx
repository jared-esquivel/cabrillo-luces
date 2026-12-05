import { CalendarDays } from 'lucide-react'
import type { LucesEvent } from '../../types'
import { dateParts, formatTimeRange } from '../../utils/date'
import { Button } from './Button'
import { ImagePlaceholder } from './ImagePlaceholder'
import { MaskReveal, Reveal } from './Reveal'

/** Cinematic featured-event presentation, designed for Deep Blue backgrounds. */
export function EventFeature({ event, headingLevel = 'h3' }: { event: LucesEvent; headingLevel?: 'h2' | 'h3' }) {
  const parts = event.date ? dateParts(event.date) : null
  const time = formatTimeRange(event.startTime, event.endTime, event.timezone)
  const Heading = headingLevel
  const registrationOpen = event.registrationStatus === 'open' && !!event.registrationUrl

  return (
    <article className="relative">
      <MaskReveal className="relative">
        <ImagePlaceholder
          src={event.image}
          alt={event.imageAlt ?? event.title}
          position={event.imagePosition}
          tone="spectrum"
          className="aspect-[4/3] rounded-[28px] sm:aspect-[16/9] lg:aspect-[21/9] lg:rounded-[40px]"
        />
        <span className="absolute right-4 top-4 rounded-full bg-luces-midnight/75 px-4 py-2 text-sm font-medium text-white sm:right-6 sm:top-6">
          {event.category}
        </span>
      </MaskReveal>

      <div className="relative grid gap-8 lg:-mt-28 lg:grid-cols-12 lg:gap-12">
        <Reveal className="pt-8 lg:col-span-4 lg:rounded-tr-[40px] lg:bg-luces-blue lg:pr-10 lg:pt-10">
          {parts ? (
            <time dateTime={event.date ?? undefined} className="block font-display leading-[0.85] text-luces-sunrise">
              <span className="block text-[clamp(5.5rem,3.5rem+7vw,10.5rem)] font-bold tracking-[-0.06em]">{parts.day}</span>
              <span className="mt-4 block text-[1.75rem] font-semibold tracking-[-0.02em]">
                {parts.month} {parts.year}
              </span>
            </time>
          ) : (
            <p className="font-display text-3xl font-semibold text-luces-sunrise">Date to be announced</p>
          )}
          <p className="mt-5 flex items-center gap-2.5 text-white/80">
            <CalendarDays aria-hidden="true" className="h-5 w-5 text-luces-sunrise" />
            {[parts?.weekday, time].filter(Boolean).join(' · ') || 'Time to be announced'}
          </p>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-8 lg:pt-36">
          <Heading className="font-display text-[clamp(2.1rem,1.4rem+2.6vw,3.75rem)] font-bold leading-[1.02] tracking-[-0.035em] text-white">
            {event.title}
          </Heading>
          <p className="lede mt-5 max-w-xl text-white/80">{event.description}</p>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Button to={`/events/${event.slug}`} variant="orange" magnetic>
              Event details
            </Button>
            <span className="text-sm text-white/70">
              {registrationOpen ? 'Registration is open' : 'Registration details coming soon'}
            </span>
          </div>
        </Reveal>
      </div>
    </article>
  )
}
