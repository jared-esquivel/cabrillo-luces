import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent as ReactKeyboardEvent } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { primaryNav } from '../../data/siteConfig'
import { useScrolled } from '../../hooks/useScrolled'
import { Button } from '../ui/Button'
import { Arrow } from '../ui/Arrow'
import { RadiantStar } from '../graphics/RadiantStar'

function Wordmark() {
  return (
    <Link to="/" className="group flex flex-col leading-none text-white" aria-label="LUCES — home">
      <span className="font-display text-[1.7rem] font-bold tracking-[-0.045em] lg:text-[1.9rem]">
        LUCES<span className="text-luces-sunrise">.</span>
      </span>
      <span className="mt-1.5 text-[0.66rem] font-semibold tracking-[0.24em] text-white/75">CABRILLO × SHPE</span>
    </Link>
  )
}

export function Navbar() {
  const scrolled = useScrolled(24)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const [lastPath, setLastPath] = useState(pathname)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  // Close the mobile menu whenever the route changes.
  if (pathname !== lastPath) {
    setLastPath(pathname)
    setOpen(false)
  }

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    panelRef.current?.querySelector<HTMLElement>('a')?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  // Keep keyboard focus inside the open menu (toggle button + panel links).
  const trapFocus = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'Tab' || !panelRef.current) return
    const focusables = [toggleRef.current, ...panelRef.current.querySelectorAll<HTMLElement>('a')].filter(Boolean) as HTMLElement[]
    const first = focusables[0]
    const last = focusables[focusables.length - 1]
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }

  const solid = scrolled || open

  return (
    <header
      data-surface="dark"
      onKeyDown={open ? trapFocus : undefined}
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,padding,box-shadow] duration-500 ease-[var(--ease-luces)] ${
        solid ? 'bg-luces-midnight py-3 shadow-[0_12px_40px_-24px_rgba(0,0,0,0.7)]' : 'bg-transparent py-5 lg:py-7'
      }`}
    >
      <nav aria-label="Primary" className="container-luces flex items-center justify-between gap-6">
        <Wordmark />

        <div className="hidden items-center gap-10 lg:flex">
          <ul className="flex items-center gap-9">
            {primaryNav.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `group relative py-2 text-[0.98rem] font-medium transition-colors duration-300 ${
                      isActive ? 'text-white' : 'text-white/80 hover:text-white'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.label}
                      <span
                        aria-hidden="true"
                        className={`absolute -bottom-0.5 left-0 h-0.5 rounded-full bg-luces-sunrise transition-[width] duration-500 ease-[var(--ease-luces)] ${
                          isActive ? 'w-full' : 'w-0 group-hover:w-full'
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
          <Button to="/join" variant="white-navy" size={solid ? 'sm' : 'md'}>
            Join our Familia
          </Button>
        </div>

        <button
          ref={toggleRef}
          type="button"
          className="grid h-12 w-12 place-items-center rounded-full text-white ring-1 ring-inset ring-white/30 transition-colors hover:bg-white/10 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X aria-hidden="true" className="h-6 w-6" /> : <Menu aria-hidden="true" className="h-6 w-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={panelRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-x-0 bottom-0 top-[72px] overflow-y-auto bg-luces-midnight lg:hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-10 h-72 w-72 rounded-full opacity-60 blur-3xl"
              style={{ background: 'var(--gradient-spectrum)' }}
            />
            <RadiantStar className="pointer-events-none absolute bottom-10 right-8 w-20 text-luces-sunrise/60" />
            <ul className="container-luces relative flex flex-col gap-1 pb-16 pt-10">
              {[...primaryNav, { label: 'Leadership', to: '/leadership' }, { label: 'Contact', to: '/contact' }].map((item, i) => (
                <motion.li
                  key={item.to}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      `group flex items-center justify-between border-b border-white/10 py-4 font-display text-[2rem] font-semibold tracking-[-0.03em] ${
                        isActive ? 'text-luces-sunrise' : 'text-white'
                      }`
                    }
                  >
                    {item.label}
                    <Arrow className="h-6 w-6 text-white/60" />
                  </NavLink>
                </motion.li>
              ))}
              <motion.li
                className="mt-8"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
              >
                <Button to="/join" variant="white-navy" size="lg" className="w-full">
                  Join our Familia
                </Button>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
