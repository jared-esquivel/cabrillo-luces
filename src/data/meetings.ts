import type { MeetingSchedule } from '../types'

/**
 * Recurring chapter meeting. The official schedule has not been supplied yet,
 * so every unconfirmed field is null and the site shows a "coming soon" state.
 *
 * Example once confirmed:
 *   day: 'Wednesdays', startTime: '17:00', endTime: '18:00',
 *   frequency: 'Every week during the semester',
 *   campus: '…', building: '…', room: '…',
 *   firstMeetingDate: '2027-01-27', recurrenceRule: 'FREQ=WEEKLY;BYDAY=WE'
 */
export const meetingSchedule: MeetingSchedule = {
  day: null,
  startTime: null,
  endTime: null,
  timezone: 'America/Los_Angeles',
  frequency: null,
  institution: 'Cabrillo College',
  campus: null,
  building: null,
  room: null,
  mapUrl: null,
  firstMeetingDate: null,
  recurrenceRule: null,
  notes: null,
}

export const meetingExpectations = [
  {
    title: 'Meet your familia',
    body: 'Connect with students who share your curiosity, your goals and, often, your story.',
  },
  {
    title: 'Hear what’s next',
    body: 'Learn about upcoming tours, panels, workshops and ways to take part.',
  },
  {
    title: 'Find your role',
    body: 'Discover where you can contribute — from planning events to leading projects.',
  },
  {
    title: 'Bring your questions',
    body: 'About SHPE, transferring, internships or STEM pathways. Come as you are.',
  },
]
