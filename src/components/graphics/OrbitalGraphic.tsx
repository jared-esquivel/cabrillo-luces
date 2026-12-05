import { useId } from 'react'
import { radiantStarPoints } from '../../utils/geometry'

interface OrbitalGraphicProps {
  className?: string
  /** Show orbiting light particles. */
  particles?: boolean
  /** Draw the central radiant star (turn off when placing the LUCES logo in the center). */
  star?: boolean
}

/** Two concentric orbits around a pulsing radiant star, with slowly orbiting light. */
export function OrbitalGraphic({ className = '', particles = true, star = true }: OrbitalGraphicProps) {
  const id = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={`${id}-glow`}>
          <stop offset="0%" stopColor="#FFAA52" stopOpacity="0.55" />
          <stop offset="60%" stopColor="#FF9951" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#FF9951" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-star`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="70%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#FFAA52" />
        </linearGradient>
      </defs>

      <circle cx="200" cy="200" r="110" fill={`url(#${id}-glow)`} className="star-pulse" />

      <g className="orbit-spin">
        <circle cx="200" cy="200" r="188" fill="none" stroke="#FFFFFF" strokeOpacity="0.38" strokeWidth="1" />
        {particles && (
          <>
            <circle cx="388" cy="200" r="4.5" fill="#FFAA52" />
            <circle cx="12" cy="200" r="2.5" fill="#FFFFFF" opacity="0.85" />
            <circle cx="200" cy="388" r="2" fill="#FFFFFF" opacity="0.6" />
          </>
        )}
      </g>

      <g className="orbit-spin-reverse">
        <circle cx="200" cy="200" r="136" fill="none" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1" />
        {particles && (
          <>
            <circle cx="200" cy="64" r="3.5" fill="#FF9951" />
            <circle cx="296" cy="296" r="2" fill="#FFFFFF" opacity="0.7" />
          </>
        )}
      </g>

      {star && (
        <g className="star-pulse">
          <polygon points={radiantStarPoints(200, 200, 78, 0.16, 0.55)} fill={`url(#${id}-star)`} />
        </g>
      )}
    </svg>
  )
}
