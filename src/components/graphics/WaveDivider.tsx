import type { CSSProperties } from 'react'

export type WaveVariant = 'a' | 'b' | 'c'

const FILLS: Record<WaveVariant, string> = {
  a: 'M0 70 C240 140 480 10 720 50 C960 90 1200 135 1440 60 L1440 156 L0 156Z',
  b: 'M0 40 C320 130 560 125 840 75 C1080 32 1260 48 1440 100 L1440 156 L0 156Z',
  c: 'M0 105 C180 45 420 20 660 62 C900 104 1140 112 1440 30 L1440 156 L0 156Z',
}

const STROKES: Record<WaveVariant, string> = {
  a: 'M0 54 C240 124 480 -6 720 34 C960 74 1200 119 1440 44',
  b: 'M0 24 C320 114 560 109 840 59 C1080 16 1260 32 1440 84',
  c: 'M0 89 C180 29 420 4 660 46 C900 88 1140 96 1440 14',
}

interface WaveEdgeProps {
  fill: string
  variant?: WaveVariant
  flip?: boolean
  accent?: string
  className?: string
  style?: CSSProperties
}

/** Bare organic wave shape — the lower portion is filled with `fill`. */
export function WaveEdge({ fill, variant = 'a', flip = false, accent, className = '', style }: WaveEdgeProps) {
  return (
    <svg
      viewBox="0 0 1440 140"
      preserveAspectRatio="none"
      overflow="visible"
      aria-hidden="true"
      focusable="false"
      className={`block h-[var(--wave-height)] w-full ${className}`}
      style={{ transform: flip ? 'scaleX(-1)' : undefined, ...style }}
    >
      {accent && (
        <path d={STROKES[variant]} fill="none" stroke={accent} strokeWidth="2" strokeOpacity="0.7" vectorEffect="non-scaling-stroke" />
      )}
      <path d={FILLS[variant]} fill={fill} />
    </svg>
  )
}

interface WaveDividerProps {
  /** Color of the section above. */
  top: string
  /** Color of the section below. */
  bottom: string
  variant?: WaveVariant
  flip?: boolean
  accent?: string
}

/** Organic transition between two section background colors. */
export function WaveDivider({ top, bottom, variant, flip, accent }: WaveDividerProps) {
  return (
    <div aria-hidden="true" className="relative -mb-px -mt-px" style={{ backgroundColor: top }}>
      <WaveEdge fill={bottom} variant={variant} flip={flip} accent={accent} />
    </div>
  )
}
