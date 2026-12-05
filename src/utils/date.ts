/** Parse YYYY-MM-DD as a calendar date (no timezone shifting). */
export function parseCalendarDate(date: string): Date {
  const [y, m, d] = date.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function formatLongDate(date: string | null): string | null {
  if (!date) return null
  return parseCalendarDate(date).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

/** "Wednesday, October 28, 2026", or "October 28–31, 2026" for multi-day events. */
export function formatDateRange(date: string | null, endDate?: string | null): string | null {
  if (!date) return null
  if (!endDate || endDate === date) return formatLongDate(date)
  const start = parseCalendarDate(date)
  const end = parseCalendarDate(endDate)
  const month = (d: Date) => d.toLocaleDateString('en-US', { month: 'long' })
  if (start.getFullYear() === end.getFullYear() && start.getMonth() === end.getMonth()) {
    return `${month(start)} ${start.getDate()}–${end.getDate()}, ${end.getFullYear()}`
  }
  const opts: Intl.DateTimeFormatOptions = { month: 'long', day: 'numeric', year: 'numeric' }
  return `${start.toLocaleDateString('en-US', opts)} – ${end.toLocaleDateString('en-US', opts)}`
}

export function formatShortDate(date: string | null): string | null {
  if (!date) return null
  return parseCalendarDate(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function dateParts(date: string) {
  const d = parseCalendarDate(date)
  return {
    day: String(d.getDate()).padStart(2, '0'),
    month: d.toLocaleDateString('en-US', { month: 'long' }),
    monthShort: d.toLocaleDateString('en-US', { month: 'short' }),
    year: String(d.getFullYear()),
    weekday: d.toLocaleDateString('en-US', { weekday: 'long' }),
  }
}

/** "10:30" → "10:30 AM" */
export function formatTime(time: string | null): string | null {
  if (!time) return null
  const [h, m] = time.split(':').map(Number)
  const suffix = h >= 12 ? 'PM' : 'AM'
  const hour = h % 12 === 0 ? 12 : h % 12
  return `${hour}:${String(m).padStart(2, '0')} ${suffix}`
}

const TZ_LABELS: Record<string, string> = {
  'America/Los_Angeles': 'Pacific Time',
  'America/Denver': 'Mountain Time',
  'America/Chicago': 'Central Time',
  'America/New_York': 'Eastern Time',
}

export function timezoneLabel(tz: string): string {
  return TZ_LABELS[tz] ?? tz
}

export function formatTimeRange(start: string | null, end: string | null, tz: string): string | null {
  const s = formatTime(start)
  if (!s) return null
  const e = formatTime(end)
  return `${s}${e ? ` – ${e}` : ''} ${timezoneLabel(tz)}`
}
