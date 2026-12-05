import { MeetingInfo } from '../ui/MeetingInfo'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { TextLink } from '../ui/TextLink'

export function MeetingSection() {
  return (
    <section aria-labelledby="meet-title" className="bg-luces-white pb-24 pt-10 lg:pb-32 lg:pt-14">
      <div className="container-luces">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeading id="meet-title" lines={['Come meet us.']} className="text-luces-blue" />
          </div>
          <Reveal className="lg:col-span-5 lg:justify-self-end">
            <p className="lede max-w-md text-luces-slate/80">Our door is open. Here’s when and where to find the LUCES familia on campus.</p>
          </Reveal>
        </div>

        <MeetingInfo className="mt-12 lg:mt-16" />

        <Reveal className="mt-6 border-t border-luces-blue/15 pt-8">
          <TextLink to="/meetings">Meeting information</TextLink>
        </Reveal>
      </div>
    </section>
  )
}
