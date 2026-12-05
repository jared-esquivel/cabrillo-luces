import type { LucesEvent, MeetingSchedule } from '../types'

/** Offset (ms) between wall-clock time in `timeZone` and UTC at instant `d`. */
function tzOffset(d: Date, timeZone: string): number {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hourCycle: 'h23',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).formatToParts(d)
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value)
  const asUtc = Date.UTC(get('year'), get('month') - 1, get('day'), get('hour'), get('minute'), get('second'))
  return asUtc - Math.floor(d.getTime() / 1000) * 1000
}

/** Convert a wall-clock date + time in an IANA zone to a UTC Date. */
export function zonedTimeToUtc(date: string, time: string, timeZone: string): Date {
  const [y, m, d] = date.split('-').map(Number)
  const [hh, mm] = time.split(':').map(Number)
  const guess = Date.UTC(y, m - 1, d, hh, mm)
  const first = tzOffset(new Date(guess), timeZone)
  let utc = guess - first
  const second = tzOffset(new Date(utc), timeZone)
  if (second !== first) utc = guess - second
  return new Date(utc)
}

const pad = (n: number) => String(n).padStart(2, '0')

function toIcsUtc(d: Date): string {
  return (
    `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}` +
    `T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}${pad(d.getUTCSeconds())}Z`
  )
}

function escapeText(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n')
}

/** Fold lines at 74 characters per RFC 5545. */
function fold(line: string): string {
  if (line.length <= 74) return line
  const chunks: string[] = []
  for (let i = 0; i < line.length; i += 73) chunks.push(line.slice(i, i + 73))
  return chunks.join('\r\n ')
}

function wrapCalendar(lines: string[]): string {
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//LUCES Cabrillo//Website//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', ...lines, 'END:VCALENDAR']
    .map(fold)
    .join('\r\n')
}

/** Returns null when the event date is not confirmed. */
export function buildEventIcs(event: LucesEvent, pageUrl: string): string | null {
  if (!event.date) return null
  const lines = ['BEGIN:VEVENT', `UID:${event.id}@luces-cabrillo`, `DTSTAMP:${toIcsUtc(new Date())}`]

  if (event.startTime) {
    lines.push(`DTSTART:${toIcsUtc(zonedTimeToUtc(event.date, event.startTime, event.timezone))}`)
    if (event.endTime) {
      lines.push(`DTEND:${toIcsUtc(zonedTimeToUtc(event.date, event.endTime, event.timezone))}`)
    }
  } else {
    lines.push(`DTSTART;VALUE=DATE:${event.date.replace(/-/g, '')}`)
  }

  lines.push(
    `SUMMARY:${escapeText(event.title)}`,
    `DESCRIPTION:${escapeText(`${event.description}\n\nDetails: ${pageUrl}`)}`,
    `URL:${pageUrl}`,
  )
  if (event.location) lines.push(`LOCATION:${escapeText(event.location)}`)
  if (event.organizer && event.contactEmail) {
    lines.push(`ORGANIZER;CN=${escapeText(event.organizer)}:mailto:${event.contactEmail}`)
  }
  lines.push('END:VEVENT')
  return wrapCalendar(lines)
}

/** Returns null until the recurring schedule is fully confirmed. */
export function buildMeetingIcs(meeting: MeetingSchedule, title: string): string | null {
  if (!meeting.firstMeetingDate || !meeting.startTime || !meeting.recurrenceRule) return null
  const where = [meeting.institution, meeting.campus, meeting.building, meeting.room].filter(Boolean).join(', ')
  const lines = [
    'BEGIN:VEVENT',
    `UID:luces-chapter-meeting@luces-cabrillo`,
    `DTSTAMP:${toIcsUtc(new Date())}`,
    `DTSTART:${toIcsUtc(zonedTimeToUtc(meeting.firstMeetingDate, meeting.startTime, meeting.timezone))}`,
  ]
  if (meeting.endTime) {
    lines.push(`DTEND:${toIcsUtc(zonedTimeToUtc(meeting.firstMeetingDate, meeting.endTime, meeting.timezone))}`)
  }
  lines.push(`RRULE:${meeting.recurrenceRule}`, `SUMMARY:${escapeText(title)}`, `LOCATION:${escapeText(where)}`, 'END:VEVENT')
  return wrapCalendar(lines)
}

export function downloadIcs(filename: string, content: string) {
  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename.endsWith('.ics') ? filename : `${filename}.ics`
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
