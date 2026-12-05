import type { LeadershipProfile } from '../types'

/**
 * Current LUCES team, as provided by the chapter (team slide, December 2026).
 * Add `major` / `bio` only once each person supplies and approves them.
 * Photo path convention: /images/leadership/first-last.jpg (square, ideally ≥ 800px).
 */
export const leadership: LeadershipProfile[] = [
  {
    id: 'daniela-gomez-garcia',
    name: 'Daniela Gómez-Garcia',
    role: 'President',
    major: null,
    bio: null,
    image: '/images/leadership/daniela-gomez-garcia.jpg',
  },
  {
    id: 'jared-esquivel',
    name: 'Jared Esquivel',
    role: 'Presenter, Outreach & Partnerships',
    major: null,
    bio: null,
    image: '/images/leadership/jared-esquivel.jpg',
  },
  {
    id: 'arelene',
    name: 'Arelene',
    role: 'Club Advisor, MESA Staff & Engineering Professor',
    major: null,
    bio: null,
    image: '/images/leadership/arelene.jpg',
  },
]
