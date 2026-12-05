import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { Arrow } from './Arrow'
import { useMagnetic } from '../../hooks/useMagnetic'

type Variant = 'orange' | 'white' | 'white-navy' | 'navy' | 'outline-light' | 'outline-dark'

const VARIANTS: Record<Variant, string> = {
  orange:
    'bg-luces-orange text-luces-midnight hover:bg-luces-sunrise shadow-[0_18px_40px_-18px_rgba(244,119,33,0.85)]',
  white: 'bg-white text-luces-blue hover:bg-luces-white shadow-[0_18px_40px_-20px_rgba(7,28,56,0.6)]',
  'white-navy': 'bg-white text-luces-midnight hover:bg-luces-white',
  navy: 'bg-luces-midnight text-white hover:bg-luces-blue',
  'outline-light': 'ring-1 ring-inset ring-white/45 text-white hover:bg-white hover:text-luces-midnight',
  'outline-dark': 'ring-1 ring-inset ring-luces-blue/35 text-luces-blue hover:bg-luces-blue hover:text-white',
}

interface ButtonProps {
  children: ReactNode
  variant?: Variant
  size?: 'sm' | 'md' | 'lg'
  className?: string
  /** Internal route. */
  to?: string
  /** External URL — opens in a new tab. */
  href?: string
  onClick?: () => void
  type?: 'button' | 'submit'
  disabled?: boolean
  arrow?: boolean
  icon?: ReactNode
  magnetic?: boolean
}

const SIZES = {
  sm: 'min-h-11 px-5 text-[0.95rem]',
  md: 'min-h-12 px-7 text-base',
  lg: 'min-h-14 px-8 text-[1.05rem]',
}

export function Button({
  children,
  variant = 'orange',
  size = 'md',
  className = '',
  to,
  href,
  onClick,
  type = 'button',
  disabled = false,
  arrow = true,
  icon,
  magnetic = false,
}: ButtonProps) {
  const mag = useMagnetic(0.22)
  const classes = `group relative inline-flex items-center justify-center gap-2.5 rounded-full font-semibold tracking-[-0.01em] transition-[background-color,color,box-shadow] duration-300 ease-[var(--ease-luces)] ${SIZES[size]} ${VARIANTS[variant]} ${
    disabled ? 'cursor-not-allowed opacity-55' : ''
  } ${className}`

  const content = (
    <>
      {icon}
      <span>{children}</span>
      {arrow && <Arrow className={size === 'sm' ? 'h-4 w-4' : 'h-5 w-5'} />}
    </>
  )

  let el: ReactNode
  if (to && !disabled) {
    el = (
      <Link to={to} className={classes}>
        {content}
      </Link>
    )
  } else if (href && !disabled) {
    el = (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {content}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    )
  } else {
    el = (
      <button type={type} onClick={onClick} disabled={disabled} className={classes}>
        {content}
      </button>
    )
  }

  if (!magnetic) return el
  return (
    <motion.span
      className="inline-flex"
      style={mag.style}
      onPointerMove={mag.onPointerMove}
      onPointerLeave={mag.onPointerLeave}
    >
      {el}
    </motion.span>
  )
}
