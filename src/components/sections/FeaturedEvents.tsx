import { getFeaturedEvent } from '../../data/events'
import { FlowLines } from '../graphics/Geometry'
import { EventFeature } from '../ui/EventFeature'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { TextLink } from '../ui/TextLink'

export function FeaturedEvents() {
  const featured = getFeaturedEvent()

  return (
    <section aria-labelledby="events-title" data-surface="dark" className="relative overflow-hidden bg-luces-blue pb-24 pt-8 text-white lg:pb-32">
      <FlowLines className="pointer-events-none absolute -right-40 -top-10 w-[56rem] max-w-none text-luces-sunrise/35" />

      <div className="container-luces relative">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeading id="events-title" lines={['Opportunity', 'starts here.']} className="text-white" />
          </div>
          <Reveal className="lg:col-span-5">
            <p className="lede max-w-md text-white/80">
              Discover our upcoming events, industry tours, workshops and professional development experiences.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 lg:mt-20">
          {featured ? (
            <EventFeature event={featured} />
          ) : (
            <Reveal className="rounded-[32px] border border-white/15 p-10 text-center">
              <p className="subheading">New events are on the way.</p>
              <p className="mt-3 text-white/75">Check back soon — or come to a meeting to hear first.</p>
            </Reveal>
          )}
        </div>

        <Reveal className="mt-14 flex border-t border-white/15 pt-8 lg:justify-end">
          <TextLink to="/events" tone="light">
            Explore all events
          </TextLink>
        </Reveal>
      </div>
    </section>
  )
}
