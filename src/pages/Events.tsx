import { useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { CalendarClock, History } from 'lucide-react'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { EVENT_CATEGORIES, events, getFeaturedEvent, getPastEvents, getUpcomingEvents } from '../data/events'
import type { LucesEvent } from '../types'
import { PageHero } from '../components/sections/PageHero'
import { WaveDivider } from '../components/graphics/WaveDivider'
import { EventFeature } from '../components/ui/EventFeature'
import { EventCard } from '../components/ui/EventCard'
import { EventFilters } from '../components/ui/EventFilters'
import type { CategoryFilter } from '../components/ui/EventFilters'
import { Reveal } from '../components/ui/Reveal'
import { TextLink } from '../components/ui/TextLink'

function EmptyState({ icon, title, body }: { icon: ReactNode; title: string; body: string }) {
  return (
    <div className="flex flex-col items-start gap-4 border-t border-luces-blue/15 py-12 sm:flex-row sm:items-center sm:gap-6">
      <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-luces-blue/8 text-luces-blue">{icon}</span>
      <div>
        <p className="font-display text-xl font-semibold text-luces-midnight">{title}</p>
        <p className="mt-1 text-luces-slate/70">{body}</p>
      </div>
    </div>
  )
}

function EventList({ title, id, items, empty }: { title: string; id: string; items: LucesEvent[]; empty: ReactNode }) {
  return (
    <section aria-labelledby={id} className="mt-20 first:mt-0">
      <div className="flex items-baseline justify-between gap-6">
        <h2 id={id} className="subheading text-luces-blue">
          {title}
        </h2>
        <span className="text-sm text-luces-slate/60">
          {items.length} {items.length === 1 ? 'event' : 'events'}
        </span>
      </div>
      <div className="mt-6" aria-live="polite">
        {items.length > 0 ? items.map((e) => <EventCard key={e.id} event={e} />) : empty}
      </div>
    </section>
  )
}

export default function Events() {
  useDocumentMeta({
    title: 'Events',
    description: 'Industry tours, panels, workshops and professional development experiences from LUCES at Cabrillo College.',
  })

  const [category, setCategory] = useState<CategoryFilter>('All')
  const featured = getFeaturedEvent()

  const counts = useMemo(() => {
    const result = { All: events.length } as Record<CategoryFilter, number>
    for (const c of EVENT_CATEGORIES) result[c] = events.filter((e) => e.category === c).length
    return result
  }, [])

  const match = (e: LucesEvent) => category === 'All' || e.category === category
  const upcoming = getUpcomingEvents().filter(match)
  const past = getPastEvents().filter(match)

  return (
    <>
      <PageHero
        lines={['Opportunity', 'starts here.']}
        intro="Industry tours, panels, workshops and professional development — experiences designed to connect Cabrillo students with what’s next."
        next="var(--luces-blue)"
      />

      {featured && (
        <section aria-label="Featured event" data-surface="dark" className="bg-luces-blue pb-24 pt-6 text-white lg:pb-32">
          <div className="container-luces">
            <EventFeature event={featured} headingLevel="h2" />
          </div>
        </section>
      )}

      <WaveDivider top={featured ? 'var(--luces-blue)' : 'var(--luces-white)'} bottom="var(--luces-white)" variant="a" />

      <div className="bg-luces-white pb-28 pt-8 lg:pb-36">
        <div className="container-luces">
          <Reveal>
            <h2 className="display-section text-luces-blue">All events</h2>
            <div className="mt-10">
              <EventFilters value={category} onChange={setCategory} counts={counts} />
            </div>
          </Reveal>

          <div className="mt-16">
            <EventList
              id="upcoming-title"
              title="Upcoming"
              items={upcoming}
              empty={
                <EmptyState
                  icon={<CalendarClock aria-hidden="true" className="h-6 w-6" />}
                  title={category === 'All' ? 'No upcoming events yet' : `No upcoming ${category.toLowerCase()} yet`}
                  body="New events are announced at chapter meetings first. Check back soon."
                />
              }
            />
            <EventList
              id="past-title"
              title="Past events"
              items={past}
              empty={
                <EmptyState
                  icon={<History aria-hidden="true" className="h-6 w-6" />}
                  title={category === 'All' ? 'No past events listed' : `No past ${category.toLowerCase()} listed`}
                  body="Event recaps will appear here as they are published."
                />
              }
            />
          </div>

          <div className="mt-16 border-t border-luces-blue/15 pt-8">
            <TextLink to="/meetings">Never miss an event — come to a meeting</TextLink>
          </div>
        </div>
      </div>
    </>
  )
}
