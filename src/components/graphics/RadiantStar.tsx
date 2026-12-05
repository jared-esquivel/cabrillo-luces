import type { CSSProperties } from 'react'
import { radiantStarPoints } from '../../utils/geometry'

interface RadiantStarProps {
  className?: string
  style?: CSSProperties
  /** Ratio of diagonal ray length to cardinal ray length. */
  minor?: number
  title?: string
}

/** The LUCES eight-point radiant star. Inherits `currentColor`. */
export function RadiantStar({ className = '', style, minor = 0.6, title }: RadiantStarProps) {
  return (
    <svg
      viewBox="-50 -50 100 100"
      className={className}
      style={style}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <polygon points={radiantStarPoints(0, 0, 50, 0.2, minor)} fill="currentColor" />
    </svg>
  )
}
