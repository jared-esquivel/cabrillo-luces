import { Link } from 'react-router-dom'
import type { LucesEvent } from '../../types'
import { dateParts, formatTimeRange } from '../../utils/date'
import { Arrow } from './Arrow'
import { ImagePlaceholder } from './ImagePlaceholder'

/** Editorial list row for the events directory — date, title, category, thumbnail. */
export function EventCard({ event }: { event: LucesEvent }) {
  const parts = event.date ? dateParts(event.date) : null
  const time = formatTimeRange(event.startTime, event.endTime, event.timezone)

  return (
    <article className="group relative grid grid-cols-[4.5rem_1fr] items-center gap-x-5 gap-y-4 border-t border-luces-blue/15 py-8 sm:grid-cols-[6rem_1fr_auto] sm:gap-x-8 lg:grid-cols-[7rem_1fr_16rem_auto] lg:py-10">
      <div className="font-display leading-none text-luces-blue">
        {parts ? (
          <time dateTime={event.date ?? undefined}>
            <span className="block text-[2.75rem] font-bold tracking-[-0.05em] sm:text-6xl">{parts.day}</span>
            <span className="mt-2 block text-sm font-semibold text-luces-orange-ink">
              {parts.monthShort} {parts.year}
            </span>
          </time>
        ) : (
          <span className="block text-sm font-medium leading-snug text-luces-slate/60">Date to be added</span>
        )}
      </div>

      <div className="min-w-0">
        <p className="text-sm font-semibold text-luces-orange-ink">{event.category}</p>
        <h3 className="mt-1.5 font-display text-2xl font-semibold leading-tight tracking-[-0.02em] text-luces-midnight sm:text-[1.75rem]">
          <Link to={`/events/${event.slug}`} className="after:absolute after:inset-0 after:content-['']">
            <span className="link-underline">{event.title}</span>
          </Link>
        </h3>
        <p className="mt-2 max-w-xl text-luces-slate/75">{event.description}</p>
        {time && <p className="mt-2 text-sm text-luces-slate/60">{time}</p>}
      </div>

      <ImagePlaceholder
        src={event.image}
        alt=""
        compact
        tone={event.status === 'past' ? 'coastal' : 'spectrum'}
        position={event.imagePosition}
        className="col-span-2 hidden aspect-[16/10] rounded-2xl lg:col-span-1 lg:block"
        imgClassName="group-hover:scale-[1.04]"
      />

      <span className="col-start-2 hidden h-12 w-12 place-items-center rounded-full bg-luces-blue/8 text-luces-blue transition-colors duration-300 group-hover:bg-luces-orange group-hover:text-luces-midnight sm:col-start-auto sm:grid">
        <Arrow />
      </span>
    </article>
  )
}
