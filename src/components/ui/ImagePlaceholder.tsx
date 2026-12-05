import { useState } from 'react'
import { ImageIcon } from 'lucide-react'
import { RadiantStar } from '../graphics/RadiantStar'
import { asset } from '../../utils/asset'

type Tone = 'spectrum' | 'midnight' | 'coastal' | 'sunrise'

const TONES: Record<Tone, string> = {
  spectrum: 'var(--gradient-spectrum)',
  midnight: 'var(--gradient-midnight)',
  coastal: 'var(--gradient-coastal)',
  sunrise: 'var(--gradient-sunrise)',
}

interface ImagePlaceholderProps {
  /** Expected asset path. If missing or it fails to load, a branded placeholder is shown. */
  src: string | null | undefined
  alt: string
  tone?: Tone
  className?: string
  imgClassName?: string
  /** CSS object-position focal point, e.g. "30% 80%". Defaults to center. */
  position?: string | null
  /** Load eagerly (above the fold). */
  priority?: boolean
  /** Hide the "Photo coming soon" pill (for small thumbnails). */
  compact?: boolean
}

/**
 * Reusable image with an art-directed fallback. Never renders a broken-image icon.
 * Give it a `key={src}` if the src can change for the same mounted instance.
 */
export function ImagePlaceholder({
  src,
  alt,
  tone = 'spectrum',
  className = '',
  imgClassName = '',
  position = null,
  priority = false,
  compact = false,
}: ImagePlaceholderProps) {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>(src ? 'loading' : 'error')
  const showFallback = status !== 'loaded'

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {showFallback && (
        <div
          className="absolute inset-0"
          style={{ background: TONES[tone] }}
          role={alt && status === 'error' ? 'img' : undefined}
          aria-label={alt && status === 'error' ? `${alt} (photo coming soon)` : undefined}
          aria-hidden={!alt || status !== 'error' ? true : undefined}
        >
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <circle cx="300" cy="80" r="150" fill="none" stroke="#fff" strokeOpacity="0.18" />
            <circle cx="300" cy="80" r="96" fill="none" stroke="#fff" strokeOpacity="0.24" />
            <path d="M-20 250 C80 190 180 300 280 230 S420 170 440 200" fill="none" stroke="#fff" strokeOpacity="0.22" strokeWidth="1.5" />
            <path d="M-20 270 C90 210 190 320 290 250 S420 190 440 222" fill="none" stroke="#fff" strokeOpacity="0.14" strokeWidth="1.5" />
          </svg>
          <RadiantStar className="absolute right-[18%] top-[12%] w-[18%] max-w-28 text-white/70" />
          {!compact && (
            <span className="absolute bottom-[max(1rem,7%)] left-[max(1rem,7%)] inline-flex items-center gap-2 rounded-full bg-luces-midnight/55 px-3.5 py-1.5 text-xs font-medium tracking-wide text-white">
              <ImageIcon aria-hidden="true" className="h-3.5 w-3.5" />
              Photo coming soon
            </span>
          )}
        </div>
      )}
      {src && status !== 'error' && (
        <img
          src={asset(src)}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          style={position ? { objectPosition: position } : undefined}
          className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700 ease-[var(--ease-luces)] ${
            status === 'loaded' ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
        />
      )}
    </div>
  )
}
