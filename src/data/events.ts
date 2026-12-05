import type { EventCategory, LucesEvent } from '../types'

export const EVENT_CATEGORIES: EventCategory[] = [
  'Industry Tours',
  'Workshops',
  'Panels',
  'Networking',
  'Community',
  'Professional Development',
]

const ORGANIZER = 'LUCES — SHPE Collegiate Chapter at Cabrillo College'

/**
 * All chapter events. To add one, copy an entry, give it a unique `id` and `slug`,
 * and fill in only what has been confirmed. See CONTENT_GUIDE.md.
 *
 * NOTE: descriptions for past events are short drafts based on the event title only.
 * Replace them with officer-approved recaps.
 */
export const events: LucesEvent[] = [
  {
    id: 'evt-2027-joby-aviation-tour',
    slug: 'joby-aviation-tour-2027',
    title: 'Joby Aviation Industry Tour',
    category: 'Industry Tours',
    theme: 'Industry connections',
    description: 'Explore the future of electric aviation and connect with industry professionals.',
    date: '2027-01-08',
    startTime: '10:30',
    endTime: null,
    timezone: 'America/Los_Angeles',
    location: null,
    image: '/images/events/joby-aviation-tour.jpg',
    imageAlt: 'A Joby Aviation electric air taxi on display inside a hangar as visitors look on',
    registrationUrl: null,
    featured: true,
    status: 'upcoming',
    registrationStatus: 'pending',
    eligibility: null,
    organizer: ORGANIZER,
    contactEmail: null,
    recap: null,
  },
  {
    id: 'evt-2026-shpe-national-convention',
    slug: 'shpe-national-convention-2026',
    title: 'SHPE 2026 National Convention',
    category: 'Professional Development',
    theme: 'SHPE familia',
    description:
      'LUCES members traveled to Indianapolis for the SHPE 2026 National Convention, joining Hispanic STEM students and professionals from across the country.',
    date: '2026-10-28',
    endDate: '2026-10-31',
    startTime: null,
    endTime: null,
    timezone: 'America/Indiana/Indianapolis',
    location: 'Indianapolis, IN',
    image: '/images/events/shpe-national-convention-2026.jpg',
    imageAlt: 'LUCES members taking a selfie in the main hall of the SHPE 2026 National Convention',
    registrationUrl: null,
    featured: false,
    status: 'past',
    registrationStatus: 'closed',
    eligibility: null,
    organizer: 'SHPE National',
    recap: null,
  },
  {
    id: 'evt-adobe-industry-panel',
    slug: 'adobe-industry-panel',
    title: 'Adobe Industry Panel',
    category: 'Panels',
    theme: 'Industry connections',
    description:
      'The Cabrillo College LUCES × Adobe Engineering Panel with Adobe HOLA — engineers and panelists shared their career journeys and answered student questions in a live Q&A.',
    date: null,
    startTime: null,
    endTime: null,
    timezone: 'America/Los_Angeles',
    location: null,
    image: '/images/events/adobe-panel.jpg',
    imagePosition: '25% 85%',
    imageAlt: 'Students in a Cabrillo classroom watching Adobe panelists on the projector screen',
    registrationUrl: null,
    featured: false,
    status: 'past',
    registrationStatus: 'closed',
    eligibility: null,
    organizer: ORGANIZER,
    recap:
      'Panelists from Adobe HOLA shared their unique paths into engineering and tech, their experiences in the industry and their advice for students. Conversations like these matter — especially for students who don’t always see themselves represented in these spaces.',
    recapUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7460731911368232960/',
  },
  {
    id: 'evt-scholarship-workshop',
    slug: 'scholarship-workshop',
    title: 'Scholarship Workshop',
    category: 'Workshops',
    theme: 'Student opportunities',
    description:
      'Find it. Apply for it. Win it! A LUCES workshop on where to find scholarships, strategies for stronger applications and how to apply strategically — featuring Jared Esquivel, 21-time scholarship recipient.',
    date: '2026-09-28',
    startTime: '15:30',
    endTime: '16:30',
    timezone: 'America/Los_Angeles',
    location: 'Room 804, Cabrillo College, Aptos',
    // Illustration supplied by the chapter. If it came from a stock site (e.g. Freepik),
    // confirm the license / attribution requirements before launch.
    image: '/images/events/scholarship-workshop.jpg',
    imageOrientation: 'portrait',
    imageAlt: 'Illustration of a graduation cap on a stack of books beside gold coins',
    registrationUrl: null,
    featured: false,
    status: 'past',
    registrationStatus: 'closed',
    eligibility: null,
    organizer: ORGANIZER,
    recap: null,
  },
  {
    id: 'evt-joby-aviation-panel',
    slug: 'joby-aviation-industry-panel',
    title: 'Joby Aviation Industry Panel',
    category: 'Panels',
    theme: 'Industry connections',
    description: 'A previous LUCES industry panel with Joby Aviation.',
    date: null,
    startTime: null,
    endTime: null,
    timezone: 'America/Los_Angeles',
    location: null,
    image: '/images/events/joby-aviation-panel.jpg',
    imageAlt: 'LUCES members in a Cabrillo classroom during the Joby Aviation panel, with panelists on the projector screen',
    registrationUrl: null,
    featured: false,
    status: 'past',
    registrationStatus: 'closed',
    eligibility: null,
    organizer: ORGANIZER,
    recap: null,
    recapUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7463257351651876864/',
  },
]

const byDateAsc = (a: LucesEvent, b: LucesEvent) =>
  (a.date ?? '9999').localeCompare(b.date ?? '9999')
const byDateDesc = (a: LucesEvent, b: LucesEvent) =>
  (b.date ?? '0000').localeCompare(a.date ?? '0000')

export const getEventBySlug = (slug: string | undefined) =>
  events.find((event) => event.slug === slug)

export const getUpcomingEvents = () =>
  events.filter((event) => event.status === 'upcoming').sort(byDateAsc)

export const getPastEvents = () =>
  events.filter((event) => event.status === 'past').sort(byDateDesc)

export const getFeaturedEvent = () =>
  getUpcomingEvents().find((event) => event.featured) ?? getUpcomingEvents()[0] ?? null
