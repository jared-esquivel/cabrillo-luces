import type { NavItem, SiteConfig } from '../types'

/**
 * Chapter-wide settings. Officers: update values here — never inside components.
 * Anything left `null` shows a tasteful "coming soon" state on the site.
 */
export const siteConfig: SiteConfig = {
  shortName: 'LUCES',
  fullName: 'Latinx United at Cabrillo in Engineering & Science',
  tagline: 'The future is brighter together.',
  affiliation: 'Cabrillo College · SHPE Collegiate Chapter',

  // Not yet confirmed — leave null until verified.
  siteUrl: null,
  contactEmail: null,
  partnershipsEmail: null,
  membershipUrl: null,
  ogImage: null,

  // Add verified chapter accounts, e.g.
  // { label: 'Instagram', url: 'https://instagram.com/…', handle: '@…' }
  socials: [],

  shpeUrl: 'https://shpe.org',
  cabrilloUrl: 'https://www.cabrillo.edu',
}

export const primaryNav: NavItem[] = [
  { label: 'About', to: '/about' },
  { label: 'Events', to: '/events' },
  { label: 'Meetings', to: '/meetings' },
  { label: 'Our Impact', to: '/impact' },
]

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: 'Explore',
    items: [
      { label: 'About Us', to: '/about' },
      { label: 'Events', to: '/events' },
      { label: 'Meetings', to: '/meetings' },
      { label: 'Our Impact', to: '/impact' },
      { label: 'Leadership', to: '/leadership' },
    ],
  },
  {
    title: 'Connect',
    items: [
      { label: 'Join LUCES', to: '/join' },
      { label: 'Partner With Us', to: '/partnerships' },
      { label: 'Contact', to: '/contact' },
      { label: 'SHPE', to: siteConfig.shpeUrl, external: true },
    ],
  },
]
