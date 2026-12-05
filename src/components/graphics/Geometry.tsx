import { motion, useReducedMotion } from 'motion/react'

interface GraphicProps {
  className?: string
}

/** Flowing parallel light lines. Inherits `currentColor`; draws itself in on view. */
export function FlowLines({ className = '' }: GraphicProps) {
  const reduce = useReducedMotion()
  const lines = [
    'M-20 220 C120 120 260 300 420 170 S640 60 760 140',
    'M-20 246 C130 150 270 320 430 196 S650 90 760 168',
    'M-20 272 C140 180 280 340 440 222 S660 120 760 196',
    'M-20 298 C150 210 290 360 450 248 S670 150 760 224',
  ]
  return (
    <svg viewBox="0 0 740 400" fill="none" className={className} aria-hidden="true" focusable="false">
      {lines.map((d, i) => (
        <motion.path
          key={d}
          d={d}
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeOpacity={1 - i * 0.2}
          initial={reduce ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 2, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
        />
      ))}
    </svg>
  )
}

/** Engineering-inspired drafting geometry: dashed orbit, protractor ticks, crosshair. */
export function EngineeringGeometry({ className = '' }: GraphicProps) {
  const ticks = Array.from({ length: 72 }, (_, i) => i)
  return (
    <svg viewBox="0 0 400 400" fill="none" className={className} aria-hidden="true" focusable="false">
      <g stroke="currentColor" strokeWidth="1.25">
        <circle cx="200" cy="200" r="176" strokeDasharray="4 8" />
        <circle cx="200" cy="200" r="120" />
        <circle cx="200" cy="200" r="64" />
        <path d="M200 0V400M0 200H400" strokeOpacity="0.6" />
        <path d="M58 58L342 342M342 58L58 342" strokeOpacity="0.35" strokeDasharray="2 6" />
        {ticks.map((i) => {
          const a = (i * 5 * Math.PI) / 180
          const r1 = i % 6 === 0 ? 132 : 125
          return (
            <line
              key={i}
              x1={200 + Math.cos(a) * 120}
              y1={200 + Math.sin(a) * 120}
              x2={200 + Math.cos(a) * r1}
              y2={200 + Math.sin(a) * r1}
            />
          )
        })}
        <rect x="192" y="192" width="16" height="16" transform="rotate(45 200 200)" />
      </g>
    </svg>
  )
}

/** Abstract arch — a gateway of light. */
export function Arch({ className = '' }: GraphicProps) {
  return (
    <svg viewBox="0 0 240 140" fill="none" className={className} aria-hidden="true" focusable="false">
      <path d="M12 140 A108 108 0 0 1 228 140" stroke="currentColor" strokeWidth="14" strokeLinecap="round" />
      <path d="M48 140 A72 72 0 0 1 192 140" stroke="currentColor" strokeWidth="2" strokeOpacity="0.6" />
      <path d="M78 140 A42 42 0 0 1 162 140" stroke="currentColor" strokeWidth="2" strokeOpacity="0.35" />
    </svg>
  )
}

const PARTICLES = [
  { left: '8%', top: '22%', size: 4, delay: '0s' },
  { left: '18%', top: '68%', size: 3, delay: '1.2s' },
  { left: '34%', top: '14%', size: 2, delay: '2.4s' },
  { left: '52%', top: '78%', size: 3, delay: '0.8s' },
  { left: '66%', top: '30%', size: 2, delay: '3.1s' },
  { left: '78%', top: '62%', size: 4, delay: '1.9s' },
  { left: '90%', top: '18%', size: 2, delay: '4s' },
]

/** Scattered twinkling points of light. Absolutely positioned — place inside a relative container. */
export function LightParticles({ className = '' }: GraphicProps) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${className}`}>
      {PARTICLES.map((p, i) => (
        <span
          key={i}
          className="twinkle absolute rounded-full bg-current"
          style={{ left: p.left, top: p.top, width: p.size, height: p.size, animationDelay: p.delay }}
        />
      ))}
    </div>
  )
}
