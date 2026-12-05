import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Arrow } from './Arrow'

type Tone = 'light' | 'dark' | 'navy' | 'orange'

const TONES: Record<Tone, string> = {
  light: 'text-white',
  dark: 'text-luces-blue',
  navy: 'text-luces-midnight',
  orange: 'text-luces-orange-ink',
}

interface TextLinkProps {
  children: ReactNode
  to?: string
  href?: string
  tone?: Tone
  className?: string
  size?: 'md' | 'lg'
}

/** Text action with an animated underline and directional arrow. */
export function TextLink({ children, to, href, tone = 'dark', className = '', size = 'lg' }: TextLinkProps) {
  const classes = `group inline-flex items-center gap-2 font-semibold tracking-[-0.01em] ${
    size === 'lg' ? 'text-[1.0625rem] lg:text-lg' : 'text-base'
  } ${TONES[tone]} ${className}`
  const inner = (
    <>
      <span className="link-underline pb-0.5">{children}</span>
      <Arrow className="h-[1.1em] w-[1.1em]" />
    </>
  )

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {inner}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    )
  }
  return (
    <Link to={to ?? '/'} className={classes}>
      {inner}
    </Link>
  )
}
