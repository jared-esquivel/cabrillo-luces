import type { EventCategory } from '../../types'
import { EVENT_CATEGORIES } from '../../data/events'

export type CategoryFilter = EventCategory | 'All'

interface EventFiltersProps {
  value: CategoryFilter
  onChange: (value: CategoryFilter) => void
  counts: Record<CategoryFilter, number>
}

export function EventFilters({ value, onChange, counts }: EventFiltersProps) {
  const options: CategoryFilter[] = ['All', ...EVENT_CATEGORIES]
  return (
    <div role="group" aria-label="Filter events by category" className="flex flex-wrap gap-2.5">
      {options.map((option) => {
        const active = option === value
        return (
          <button
            key={option}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option)}
            className={`inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-[0.95rem] font-medium transition-colors duration-300 ${
              active
                ? 'bg-luces-blue text-white'
                : 'bg-white text-luces-slate ring-1 ring-inset ring-luces-blue/15 hover:ring-luces-blue/50'
            }`}
          >
            {option}
            <span className={`text-xs tabular-nums ${active ? 'text-white/70' : 'text-luces-slate/60'}`}>{counts[option] ?? 0}</span>
          </button>
        )
      })}
    </div>
  )
}
