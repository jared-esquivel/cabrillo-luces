import { useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { useParams } from 'react-router-dom'
import { CalendarDays, CalendarPlus, Check, Clock, Link2, Mail, MapPin, Ticket, UserRound, Users } from 'lucide-react'
import { motion } from 'motion/react'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { getEventBySlug } from '../data/events'
import { siteConfig } from '../data/siteConfig'
import { formatDateRange, formatTimeRange } from '../utils/date'
import { buildEventIcs, downloadIcs, zonedTimeToUtc } from '../utils/ics'
import { FluidGradient } from '../components/graphics/FluidGradient'
import { WaveEdge } from '../components/graphics/WaveDivider'
import { RadiantStar } from '../components/graphics/RadiantStar'
import { ImagePlaceholder } from '../components/ui/ImagePlaceholder'
import { Button } from '../components/ui/Button'
import { MaskReveal, Reveal, RevealLines } from '../components/ui/Reveal'
import { TextLink } from '../components/ui/TextLink'
import NotFound from './NotFound'

function Fact({ icon, label, value, pending }: { icon: ReactNode; label: string; value: ReactNode | null; pending: string }) {
  return (
    <div className="flex gap-4 border-t border-luces-blue/15 py-6">
      <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-luces-orange/12 text-luces-orange-ink">{icon}</span>
      <div>
        <dt className="text-sm font-medium text-luces-slate/60">{label}</dt>
        <dd className={`mt-1 text-lg ${value ? 'font-medium text-luces-midnight' : 'text-luces-slate/70'}`}>{value ?? pending}</dd>
      </div>
    </div>
  )
}

export default function EventDetails() {
  const { slug } = useParams()
  const event = getEventBySlug(slug)
  const [copied, setCopied] = useState(false)

  const structuredData = useMemo(() => {
    // Only emit schema.org Event data when the essential facts are verified.
    if (!event || !event.date || !event.startTime || !event.location) return null
    return {
      '@context': 'https://schema.org',
      '@type': 'Event',
      name: event.title,
      description: event.description,
      startDate: zonedTimeToUtc(event.date, event.startTime, event.timezone).toISOString(),
      eventStatus: event.status === 'cancelled' ? 'https://schema.org/EventCancelled' : 'https://schema.org/EventScheduled',
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      location: { '@type': 'Place', name: event.location },
      organizer: { '@type': 'Organization', name: event.organizer ?? siteConfig.shortName },
    }
  }, [event])

  useDocumentMeta({
    title: event?.title ?? 'Event not found',
    description: event?.description ?? 'This event could not be found.',
    image: event?.image ?? null,
    type: 'event',
    structuredData,
  })

  if (!event) return <NotFound />

  const longDate = formatDateRange(event.date, event.endDate)
  const time = formatTimeRange(event.startTime, event.endTime, event.timezone)
  const registrationOpen = event.registrationStatus === 'open' && !!event.registrationUrl
  const contact = event.contactEmail ?? siteConfig.contactEmail
  const canCalendar = !!event.date && event.status === 'upcoming'

  const pageUrl = typeof window !== 'undefined' ? window.location.href : ''

  const addToCalendar = () => {
    const ics = buildEventIcs(event, pageUrl)
    if (ics) downloadIcs(event.slug, ics)
  }

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(pageUrl)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = pageUrl
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      ta.remove()
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2400)
  }

  const registration =
    event.status === 'past'
      ? 'This event has ended.'
      : event.status === 'cancelled'
        ? 'This event has been cancelled.'
        : registrationOpen
          ? 'Registration is open.'
          : event.registrationStatus === 'closed'
            ? 'Registration is closed.'
            : null

  return (
    <article>
      <header data-surface="dark" className="relative isolate overflow-hidden text-white" style={{ background: 'var(--gradient-midnight)' }}>
        <div className="pointer-events-none absolute -right-[40%] -top-[6%] h-[60%] w-[130%] opacity-80 md:-right-[8%] md:h-[90%] md:w-[46%]">
          <FluidGradient className="h-full w-full" glow={false} />
        </div>
        <div className="container-luces relative z-10 pt-36 sm:pt-44 lg:pt-48">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap items-center gap-3 text-sm font-medium"
          >
            <span className="rounded-full bg-luces-orange px-3.5 py-1.5 text-luces-midnight">{event.category}</span>
            <span className="rounded-full px-3.5 py-1.5 ring-1 ring-inset ring-white/30">
              {event.status === 'upcoming' ? 'Upcoming' : event.status === 'past' ? 'Past event' : 'Cancelled'}
            </span>
          </motion.p>
          <RevealLines as="h1" immediate delay={0.1} className="display-page mt-6 max-w-[16ch]" lines={[event.title]} />
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-lg text-white/85"
          >
            <span className="inline-flex items-center gap-2">
              <CalendarDays aria-hidden="true" className="h-5 w-5 text-luces-sunrise" />
              {longDate ?? 'Date to be announced'}
            </span>
            {time && (
              <span className="inline-flex items-center gap-2">
                <Clock aria-hidden="true" className="h-5 w-5 text-luces-sunrise" />
                {time}
              </span>
            )}
          </motion.p>
        </div>

        <div className="container-luces relative z-10 mt-12 lg:mt-16">
          <MaskReveal>
            <ImagePlaceholder
              src={event.image}
              alt={event.imageAlt ?? event.title}
              position={event.imagePosition}
              priority
              className={
                event.imageOrientation === 'portrait'
                  ? 'aspect-[4/5] max-w-md rounded-[28px] lg:rounded-[40px]'
                  : 'aspect-[4/3] rounded-[28px] sm:aspect-[16/9] lg:aspect-[21/9] lg:rounded-[40px]'
              }
            />
          </MaskReveal>
        </div>
        <WaveEdge fill="var(--luces-white)" variant="a" className="relative z-0 -mt-[calc(var(--wave-height)*0.9)]" />
      </header>

      <div className="bg-luces-white pb-28 pt-12 lg:pb-36 lg:pt-16">
        <div className="container-luces grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <h2 className="subheading text-luces-blue">About this event</h2>
              <p className="lede mt-5 text-luces-slate/85">{event.description}</p>
              {event.recap ? (
                <div className="mt-8 space-y-5 text-luces-slate/85">
                  {event.recap.split(/\n\s*\n/).map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              ) : (
                event.status === 'past' &&
                !event.recapUrl && <p className="mt-6 text-luces-slate/70">A full recap and photos from this event will be published here.</p>
              )}
              {event.recapUrl && (
                <div className="mt-8">
                  <TextLink href={event.recapUrl}>Read the recap on LinkedIn</TextLink>
                </div>
              )}
            </Reveal>

            <Reveal className="mt-12">
              <div className="flex flex-wrap items-center gap-4">
                {registrationOpen && event.registrationUrl && (
                  <Button href={event.registrationUrl} variant="orange" icon={<Ticket aria-hidden="true" className="h-5 w-5" />}>
                    Register
                  </Button>
                )}
                {canCalendar && (
                  <Button onClick={addToCalendar} variant="navy" arrow={false} icon={<CalendarPlus aria-hidden="true" className="h-5 w-5" />}>
                    Add to calendar
                  </Button>
                )}
                <Button
                  onClick={copyLink}
                  variant="outline-dark"
                  arrow={false}
                  icon={copied ? <Check aria-hidden="true" className="h-5 w-5" /> : <Link2 aria-hidden="true" className="h-5 w-5" />}
                >
                  {copied ? 'Link copied' : 'Copy event link'}
                </Button>
              </div>
              <p className="sr-only" aria-live="polite">
                {copied ? 'Event link copied to clipboard' : ''}
              </p>
              {canCalendar && (
                <p className="mt-4 text-sm text-luces-slate/70">
                  Downloads an .ics file for Apple Calendar, Google Calendar or Outlook{event.location ? '' : ' — location will be added once confirmed'}.
                </p>
              )}
            </Reveal>
          </div>

          <aside className="lg:col-span-5" aria-label="Event details">
            <Reveal>
              <dl className="border-b border-luces-blue/15">
                <Fact icon={<CalendarDays aria-hidden="true" className="h-5 w-5" />} label="Date" value={longDate} pending="To be announced" />
                <Fact icon={<Clock aria-hidden="true" className="h-5 w-5" />} label="Time" value={time} pending={event.status === 'past' ? 'Not listed' : 'To be announced'} />
                <Fact icon={<MapPin aria-hidden="true" className="h-5 w-5" />} label="Location" value={event.location} pending="Location to be confirmed" />
                <Fact icon={<UserRound aria-hidden="true" className="h-5 w-5" />} label="Organizer" value={event.organizer ?? null} pending="LUCES at Cabrillo College" />
                <Fact icon={<Users aria-hidden="true" className="h-5 w-5" />} label="Guest eligibility" value={event.eligibility} pending="Eligibility details coming soon" />
                <Fact icon={<Ticket aria-hidden="true" className="h-5 w-5" />} label="Registration" value={registration} pending="Registration details coming soon" />
                <Fact
                  icon={<Mail aria-hidden="true" className="h-5 w-5" />}
                  label="Contact"
                  value={
                    contact ? (
                      <a className="underline decoration-luces-orange underline-offset-4" href={`mailto:${contact}`}>
                        {contact}
                      </a>
                    ) : null
                  }
                  pending="Contact details coming soon"
                />
              </dl>
            </Reveal>
            <div className="relative mt-10">
              <RadiantStar className="absolute -top-2 right-2 w-8 text-luces-orange" />
              <TextLink to="/events">Back to all events</TextLink>
            </div>
          </aside>
        </div>
      </div>
    </article>
  )
}
