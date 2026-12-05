import type { ReactNode } from 'react'
import { Globe, Mail, MapPin, Share2 } from 'lucide-react'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { siteConfig } from '../data/siteConfig'
import { meetingSchedule } from '../data/meetings'
import { PageHero } from '../components/sections/PageHero'
import { Reveal } from '../components/ui/Reveal'
import { TextLink } from '../components/ui/TextLink'

function Channel({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <Reveal as="li" className="grid gap-5 border-t border-luces-blue/15 py-10 sm:grid-cols-[4rem_14rem_1fr] sm:items-start">
      <span className="grid h-14 w-14 place-items-center rounded-full bg-luces-orange/12 text-luces-orange-ink">{icon}</span>
      <h2 className="subheading text-luces-blue">{title}</h2>
      <div className="text-lg text-luces-slate/85 sm:pt-1.5">{children}</div>
    </Reveal>
  )
}

export default function Contact() {
  useDocumentMeta({
    title: 'Contact',
    description: 'How to reach LUCES, the SHPE collegiate chapter at Cabrillo College.',
  })

  return (
    <>
      <PageHero lines={['Let’s', 'connect.']} intro="Questions about membership, events or collaboration? Here’s how to reach the chapter." />

      <section aria-label="Contact channels" className="bg-luces-white pb-[calc(var(--wave-height)+5rem)] pt-8">
        <div className="container-luces">
          <ul className="border-b border-luces-blue/15">
            <Channel icon={<Mail aria-hidden="true" className="h-6 w-6" />} title="Email">
              {siteConfig.contactEmail ? (
                <a className="font-medium text-luces-blue underline decoration-luces-orange underline-offset-4" href={`mailto:${siteConfig.contactEmail}`}>
                  {siteConfig.contactEmail}
                </a>
              ) : (
                <p className="text-luces-slate/70">The official chapter email will be listed here once confirmed.</p>
              )}
            </Channel>
            <Channel icon={<Share2 aria-hidden="true" className="h-6 w-6" />} title="Social">
              {siteConfig.socials.length ? (
                <ul className="space-y-2">
                  {siteConfig.socials.map((s) => (
                    <li key={s.url}>
                      <TextLink href={s.url} size="md">
                        {s.label}
                        {s.handle ? ` · ${s.handle}` : ''}
                      </TextLink>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-luces-slate/70">Official chapter social accounts will be listed here once confirmed.</p>
              )}
            </Channel>
            <Channel icon={<MapPin aria-hidden="true" className="h-6 w-6" />} title="In person">
              <p>
                Come to a chapter meeting at {meetingSchedule.institution}.
              </p>
              <div className="mt-3">
                <TextLink to="/meetings" size="md">
                  Meeting information
                </TextLink>
              </div>
            </Channel>
            <Channel icon={<Globe aria-hidden="true" className="h-6 w-6" />} title="Networks">
              <ul className="space-y-3">
                <li>
                  <TextLink href={siteConfig.shpeUrl} size="md">
                    SHPE
                  </TextLink>
                </li>
                <li>
                  <TextLink href={siteConfig.cabrilloUrl} size="md">
                    Cabrillo College
                  </TextLink>
                </li>
              </ul>
            </Channel>
          </ul>
          <p className="mt-10 max-w-2xl text-sm text-luces-slate/70">
            This site does not include a contact form, so nothing you type here is sent anywhere. Please use the channels above.
          </p>
        </div>
      </section>
    </>
  )
}
