import type { ReactNode } from 'react'
import { Reveal, RevealLines } from './Reveal'

interface SectionHeadingProps {
  lines: ReactNode[]
  id?: string
  as?: 'h1' | 'h2'
  size?: 'section' | 'page'
  className?: string
  intro?: ReactNode
  introClassName?: string
  immediate?: boolean
}

export function SectionHeading({
  lines,
  id,
  as = 'h2',
  size = 'section',
  className = '',
  intro,
  introClassName = '',
  immediate,
}: SectionHeadingProps) {
  return (
    <div>
      <RevealLines
        as={as}
        id={id}
        lines={lines}
        immediate={immediate}
        className={`${size === 'page' ? 'display-page' : 'display-section'} ${className}`}
      />
      {intro && (
        <Reveal delay={0.15}>
          <p className={`lede mt-6 max-w-xl lg:mt-8 ${introClassName}`}>{intro}</p>
        </Reveal>
      )}
    </div>
  )
}
