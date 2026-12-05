/**
 * Content models for the LUCES website.
 * Every optional fact is `null` until it has been verified by chapter officers —
 * components render a "pending" state instead of inventing details.
 */

export type EventCategory =
  | 'Industry Tours'
  | 'Workshops'
  | 'Panels'
  | 'Networking'
  | 'Community'
  | 'Professional Development'

export type EventStatus = 'upcoming' | 'past' | 'cancelled'
export type RegistrationStatus = 'pending' | 'open' | 'closed'

/** Mirrors the `Event` model from the project brief (named LucesEvent to avoid clashing with the DOM `Event` type). */
export interface LucesEvent {
  id: string
  slug: string
  title: string
  category: EventCategory
  /** Short editorial label shown on the homepage, e.g. "Industry connections". */
  theme?: string | null
  description: string
  /** ISO date, YYYY-MM-DD, in the event's own timezone. */
  date: string | null
  /** Last day (YYYY-MM-DD) for multi-day events; leave null for single-day events. */
  endDate?: string | null
  /** 24-hour time, HH:mm. */
  startTime: string | null
  endTime: string | null
  /** IANA timezone, e.g. America/Los_Angeles. */
  timezone: string
  location: string | null
  image: string | null
  imageAlt?: string | null
  /** Focal point for cropping, as CSS object-position (e.g. "30% 80%"). */
  imagePosition?: string | null
  /** Set to 'portrait' for tall photos so detail pages don't crop them into a wide banner. */
  imageOrientation?: 'landscape' | 'portrait'
  registrationUrl: string | null
  featured: boolean
  status: EventStatus
  registrationStatus: RegistrationStatus
  eligibility: string | null
  organizer?: string | null
  contactEmail?: string | null
  /** Longer recap text, published after the event. Paragraphs separated by blank lines. */
  recap?: string | null
  /** Link to a public recap post (e.g. LinkedIn), shown on the event page. */
  recapUrl?: string | null
}

export interface MeetingSchedule {
  /** e.g. "Wednesdays" */
  day: string | null
  startTime: string | null
  endTime: string | null
  timezone: string
  /** e.g. "Every week during the fall and spring semesters" */
  frequency: string | null
  institution: string
  campus: string | null
  building: string | null
  room: string | null
  /** Verified map / directions link. */
  mapUrl: string | null
  /** First meeting date (YYYY-MM-DD) — required for calendar download. */
  firstMeetingDate: string | null
  /** iCalendar RRULE, e.g. "FREQ=WEEKLY;BYDAY=WE" — required for calendar download. */
  recurrenceRule: string | null
  notes: string | null
}

export interface LeadershipProfile {
  id: string
  name: string | null
  role: string | null
  major: string | null
  bio: string | null
  image: string | null
}

export interface SocialLink {
  label: string
  url: string
  handle?: string
}

export interface SiteConfig {
  shortName: string
  fullName: string
  tagline: string
  affiliation: string
  /** Production URL (no trailing slash). Leave null until a domain is approved. */
  siteUrl: string | null
  contactEmail: string | null
  partnershipsEmail: string | null
  membershipUrl: string | null
  socials: SocialLink[]
  shpeUrl: string
  cabrilloUrl: string
  /** Absolute path to a 1200×630 social sharing image in /public. */
  ogImage: string | null
}

export interface NavItem {
  label: string
  to: string
  external?: boolean
}
