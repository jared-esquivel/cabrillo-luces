import type { ReactNode } from 'react'
import { CalendarDays, MapPin } from 'lucide-react'
import { meetingSchedule } from '../../data/meetings'
import { formatTimeRange } from '../../utils/date'
import { Reveal } from './Reveal'

function Detail({ label, value, pending }: { label: string; value: string | null; pending: string }) {
  return (
    <div className="grid gap-1 sm:grid-cols-[8.5rem_1fr] sm:gap-6">
      <dt className="text-sm font-medium text-luces-slate/60">{label}</dt>
      <dd className={value ? 'text-lg font-medium text-luces-slate' : 'flex items-center gap-2.5 text-lg text-luces-slate/70'}>
        {!value && <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-luces-orange" />}
        {value ?? pending}
      </dd>
    </div>
  )
}

function Column({ icon, title, children, className = '' }: { icon: ReactNode; title: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <div className="flex items-center gap-4">
        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-luces-orange/12 text-luces-orange">{icon}</span>
        <h3 className="subheading text-luces-blue">{title}</h3>
      </div>
      <dl className="mt-8 space-y-5">{children}</dl>
    </div>
  )
}

/** Open two-column "when / where" layout. Reads from data/meetings.ts. */
export function MeetingInfo({ className = '' }: { className?: string }) {
  const m = meetingSchedule
  const time = formatTimeRange(m.startTime, m.endTime, m.timezone)
  const dayTime = m.day && time ? `${m.day} · ${time}` : m.day ?? time
  const place = [m.building, m.room].filter(Boolean).join(', ') || null

  return (
    <div className={`grid border-t border-luces-blue/15 md:grid-cols-2 ${className}`}>
      <Reveal className="py-10 md:border-r md:border-luces-blue/15 md:py-12 md:pr-12 lg:pr-20">
        <Column icon={<CalendarDays aria-hidden="true" className="h-6 w-6" />} title="When we meet">
          <Detail label="Day & time" value={dayTime} pending="Day and time coming soon" />
          <Detail label="Frequency" value={m.frequency} pending="Meeting frequency to be announced" />
        </Column>
      </Reveal>
      <Reveal delay={0.12} className="border-t border-luces-blue/15 py-10 md:border-t-0 md:py-12 md:pl-12 lg:pl-20">
        <Column icon={<MapPin aria-hidden="true" className="h-6 w-6" />} title="Where we meet">
          <Detail label="Campus" value={[m.institution, m.campus].filter(Boolean).join(' · ')} pending="Cabrillo College" />
          <Detail label="Building & room" value={place} pending="Building and room to be confirmed" />
        </Column>
      </Reveal>
    </div>
  )
}
