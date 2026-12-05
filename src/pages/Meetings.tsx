import { CalendarPlus, MapPinned } from 'lucide-react'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { meetingExpectations, meetingSchedule } from '../data/meetings'
import { buildMeetingIcs, downloadIcs } from '../utils/ics'
import { PageHero } from '../components/sections/PageHero'
import { JoinSection } from '../components/sections/JoinSection'
import { WaveDivider } from '../components/graphics/WaveDivider'
import { EngineeringGeometry } from '../components/graphics/Geometry'
import { MeetingInfo } from '../components/ui/MeetingInfo'
import { Button } from '../components/ui/Button'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'

export default function Meetings() {
  useDocumentMeta({
    title: 'Meetings',
    description: 'When and where LUCES meets at Cabrillo College, and what to expect at a chapter meeting.',
  })

  const ics = buildMeetingIcs(meetingSchedule, 'LUCES chapter meeting')

  return (
    <>
      <PageHero
        lines={['Come', 'meet us.']}
        intro="Chapter meetings are the heartbeat of LUCES — where plans take shape, opportunities are shared and new members find their place."
      />

      <section aria-labelledby="schedule-title" className="bg-luces-white pb-24 pt-8 lg:pb-32">
        <div className="container-luces">
          <h2 id="schedule-title" className="sr-only">
            Meeting schedule
          </h2>
          <MeetingInfo />
          <Reveal className="flex flex-col gap-6 border-t border-luces-blue/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-4">
              {ics && (
                <Button onClick={() => downloadIcs('luces-meetings', ics)} variant="navy" arrow={false} icon={<CalendarPlus aria-hidden="true" className="h-5 w-5" />}>
                  Add meetings to calendar
                </Button>
              )}
              {meetingSchedule.mapUrl && (
                <Button href={meetingSchedule.mapUrl} variant="outline-dark" icon={<MapPinned aria-hidden="true" className="h-5 w-5" />}>
                  Directions
                </Button>
              )}
            </div>
            {(!ics || !meetingSchedule.mapUrl) && (
              <p className="max-w-md text-luces-slate/70">
                {!ics && 'A calendar download will be available once the official schedule is confirmed. '}
                {!meetingSchedule.mapUrl && 'Directions will be added once the meeting room is confirmed.'}
              </p>
            )}
          </Reveal>
          {meetingSchedule.notes && <p className="mt-6 text-luces-slate/80">{meetingSchedule.notes}</p>}
        </div>
      </section>

      <WaveDivider top="var(--luces-white)" bottom="var(--luces-orange)" variant="c" />

      <section aria-labelledby="expect-title" data-surface="orange" className="relative overflow-hidden bg-luces-orange pb-24 pt-8 text-luces-midnight lg:pb-32">
        <EngineeringGeometry className="pointer-events-none absolute -right-32 -top-20 w-[34rem] text-luces-midnight/[0.12]" />
        <div className="container-luces relative">
          <SectionHeading id="expect-title" lines={['What to', 'expect.']} className="text-luces-midnight" />
          <ul className="mt-14 grid gap-x-12 gap-y-12 md:grid-cols-2 lg:mt-20">
            {meetingExpectations.map((item, i) => (
              <Reveal as="li" key={item.title} delay={(i % 2) * 0.1} className="border-t-2 border-luces-midnight pt-6">
                <h3 className="subheading">{item.title}</h3>
                <p className="mt-3 max-w-md text-luces-midnight/85">{item.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <WaveDivider top="var(--luces-orange)" bottom="var(--luces-teal)" variant="a" flip />
      <JoinSection />
    </>
  )
}
