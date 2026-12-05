import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { leadership } from '../data/leadership'
import type { LeadershipProfile } from '../types'
import { PageHero } from '../components/sections/PageHero'
import { ImagePlaceholder } from '../components/ui/ImagePlaceholder'
import { Reveal } from '../components/ui/Reveal'
import { TextLink } from '../components/ui/TextLink'

const SHAPES = ['rounded-[32px] rounded-tl-[120px]', 'rounded-[32px]', 'rounded-[32px] rounded-br-[120px]']
const TONES = ['coastal', 'sunrise', 'spectrum', 'midnight'] as const

function Profile({ person, index }: { person: LeadershipProfile; index: number }) {
  const name = person.name ?? 'Name to be announced'
  return (
    <Reveal as="li" delay={(index % 3) * 0.08} className={index % 3 === 1 ? 'lg:mt-20' : ''}>
      <ImagePlaceholder
        src={person.image}
        alt={person.name ? `Portrait of ${person.name}` : 'Executive board portrait'}
        tone={TONES[index % TONES.length]}
        className={`aspect-square ${SHAPES[index % SHAPES.length]}`}
      />
      <h2 className={`mt-6 font-display text-2xl font-semibold tracking-[-0.02em] ${person.name ? 'text-luces-midnight' : 'text-luces-slate/60'}`}>
        {name}
      </h2>
      <p className="mt-1 font-medium text-luces-orange-ink">{person.role ?? 'Executive board position'}</p>
      {person.major && <p className="mt-1 text-sm text-luces-slate/70">{person.major}</p>}
      {person.bio && <p className="mt-3 text-luces-slate/80">{person.bio}</p>}
    </Reveal>
  )
}

export default function Leadership() {
  useDocumentMeta({
    title: 'Leadership',
    description: 'Meet the students and advisor who lead LUCES at Cabrillo College.',
  })

  return (
    <>
      <PageHero
        lines={['The people', 'behind the light.']}
        intro="LUCES is led by students, for students — with an advisor who has our backs. Meet the team lighting the way this year."
      />
      <section aria-label="Our team" className="bg-luces-white pb-[calc(var(--wave-height)+5rem)] pt-8">
        <div className="container-luces">
          <ul className="grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
            {leadership.map((p, i) => (
              <Profile key={p.id} person={p} index={i} />
            ))}
          </ul>
          <div className="mt-20 flex flex-col gap-6 border-t border-luces-blue/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-lg text-luces-slate/75">Interested in leading? Officer opportunities are shared with members at chapter meetings.</p>
            <TextLink to="/join">Join our Familia</TextLink>
          </div>
        </div>
      </section>
    </>
  )
}
