# LUCES Website Content Guide

For LUCES officers: how to keep the site current **without redesigning it**.
All content lives in `src/data/`. You should not need to edit anything in `src/components/` or `src/pages/`.

> **Golden rule:** only publish what's confirmed. Leave a field as `null` and the site automatically shows a polished "coming soon" state.

After any edit, run:

```bash
npm run lint && npm run build
```

If both pass, the change is safe to deploy.

---

## 1. Update meeting information

File: `src/data/meetings.ts`

```ts
export const meetingSchedule: MeetingSchedule = {
  day: 'Wednesdays',                 // shown as-is
  startTime: '17:00',                // 24-hour HH:mm
  endTime: '18:00',
  timezone: 'America/Los_Angeles',
  frequency: 'Every week during the semester',
  institution: 'Cabrillo College',
  campus: 'Aptos campus',
  building: 'Building …',
  room: 'Room …',
  mapUrl: 'https://…',              // enables the "Directions" button
  firstMeetingDate: '2027-01-27',    // with recurrenceRule, enables "Add meetings to calendar"
  recurrenceRule: 'FREQ=WEEKLY;BYDAY=WE',
  notes: null,
}
```

`recurrenceRule` examples: weekly Wednesday `FREQ=WEEKLY;BYDAY=WE` · every other Tuesday `FREQ=WEEKLY;INTERVAL=2;BYDAY=TU` · stop at semester end: add `;UNTIL=20270515T000000Z`.

The homepage "Come meet us." section and `/meetings` update automatically.

## 2. Add an upcoming event

File: `src/data/events.ts` — copy an existing entry into the `events` array:

```ts
{
  id: 'evt-2027-resume-workshop',          // unique
  slug: 'resume-workshop-2027',            // becomes /events/resume-workshop-2027
  title: 'Résumé Workshop',
  category: 'Workshops',                   // Industry Tours | Workshops | Panels | Networking | Community | Professional Development
  theme: 'Professional growth',            // short homepage label (optional)
  description: 'One or two sentences.',
  date: '2027-02-12',                      // YYYY-MM-DD or null
  startTime: '12:00',                      // HH:mm or null
  endTime: '13:00',
  timezone: 'America/Los_Angeles',
  location: null,                          // fill once confirmed
  image: '/images/events/resume-workshop.webp',
  imageAlt: 'Students reviewing résumés together',
  registrationUrl: null,
  featured: false,                         // true = shown in the homepage feature
  status: 'upcoming',                      // upcoming | past | cancelled
  registrationStatus: 'pending',           // pending | open | closed
  eligibility: null,                       // e.g. 'Open to all Cabrillo students'
  organizer: 'LUCES — SHPE Collegiate Chapter at Cabrillo College',
  contactEmail: null,
  recap: null,
},
```

- Only one upcoming event should have `featured: true`. If none does, the soonest upcoming event is featured.
- "Add to calendar" appears as soon as `date` is set.

## 3. Add registration links

On the event, set **both**:

```ts
registrationUrl: 'https://…',
registrationStatus: 'open',
```

The "Register" button appears only when both are set. Use `'closed'` when registration ends.

## 4. Publish an event recap

When an event is over:

```ts
status: 'past',
registrationStatus: 'closed',
recap: `First paragraph of the recap.

Second paragraph — separate paragraphs with a blank line.`,
```

Add the photo at the event's `image` path. Past events appear on `/events`, `/impact` (timeline) and the homepage "Experiences that shape futures." section (three most recent).

Please replace the draft one-line descriptions of the Adobe Industry Panel, Scholarship Workshop and Joby Aviation Industry Panel with officer-approved text and add their dates.

## 5. Update the executive board

File: `src/data/leadership.ts`

```ts
{ id: 'board-1', name: 'Full Name', role: 'President', major: 'Mechanical Engineering',
  bio: 'One or two sentences.', image: '/images/leadership/full-name.jpg' },
```

Add or remove entries freely; the layout adapts. Get each officer's consent before publishing their name and photo.

## 6. Replace image placeholders

Drop files into `public/images/` using these exact paths — the site picks them up automatically:

| Path | Where it appears | Suggested ratio |
|---|---|---|
| `public/images/community/luces-familia.jpg` | Home "A Familia." + About (SHPE 2026 convention group photo) | 5:4 |
| `public/images/events/joby-aviation-tour.jpg` | Joby tour feature + event page (Joby hangar photo — confirm usage rights) | 21:9 (keep subject centered) |
| `public/images/events/adobe-panel.jpg` | Adobe Industry Panel | 4:3 |
| `public/images/events/shpe-national-convention-2026.jpg` | SHPE 2026 National Convention | 3:2 |
| `public/images/events/scholarship-workshop.jpg` | Scholarship Workshop (illustration — confirm stock license/attribution) | 1:1 |
| `public/images/events/joby-aviation-panel.jpg` | Joby Aviation Industry Panel | 16:9 |
| `public/images/leadership/*.jpg` | Leadership profiles | 1:1 (square) |
| `public/images/branding/luces-logo.png` | LUCES logo (hero badge; favicons in `public/`) | In use |
| `public/images/branding/shpe-logo.png` | SHPE logo (About page, footer) | In use |
| `public/images/branding/cabrillo-logo.png` | Cabrillo College logo (footer); uncropped original in `cabrillo-logo-original.png` | In use |

Missing images never break: a branded placeholder appears instead. Only use photos of real LUCES activities, with permission; Joby Aviation imagery must be approved by Joby.

## 7. Update contact & social links

File: `src/data/siteConfig.ts`

```ts
contactEmail: 'chapter-email@…',
partnershipsEmail: null,          // falls back to contactEmail
membershipUrl: 'https://…',       // enables "Become a member" on /join
socials: [
  { label: 'Instagram', url: 'https://instagram.com/…', handle: '@…' },
],
siteUrl: 'https://…',             // once the domain is approved
ogImage: '/images/branding/og-image.png',
```

Socials appear in the footer and on `/contact` automatically.

## 8. Maintaining the design

- Don't add new colors or fonts — see `BRAND_GUIDELINES.md`.
- Don't add statistics or partner names unless they are verified.
- Copy for values, pillars and partnership opportunities lives in `src/data/content.ts`.
- If something looks wrong after an edit, check for a missing comma or quote in the data file — `npm run build` will point to the line.
