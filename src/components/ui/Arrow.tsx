import { ArrowUpRight } from 'lucide-react'

/** Directional arrow that slides out and back in on parent `.group` hover. */
export function Arrow({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`relative inline-flex shrink-0 overflow-hidden ${className}`}>
      <ArrowUpRight
        strokeWidth={2.25}
        className="absolute inset-0 h-full w-full transition-transform duration-500 ease-[var(--ease-luces)] group-hover:-translate-y-full group-hover:translate-x-full group-focus-visible:-translate-y-full group-focus-visible:translate-x-full motion-reduce:transition-none"
      />
      <ArrowUpRight
        strokeWidth={2.25}
        className="absolute inset-0 h-full w-full -translate-x-full translate-y-full transition-transform duration-500 ease-[var(--ease-luces)] group-hover:translate-x-0 group-hover:translate-y-0 group-focus-visible:translate-x-0 group-focus-visible:translate-y-0 motion-reduce:transition-none"
      />
    </span>
  )
}
