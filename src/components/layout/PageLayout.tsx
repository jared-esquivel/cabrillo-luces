import { Suspense, useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Navbar } from './Navbar'
import { Footer } from './Footer'

/** Shared SVG definitions (organic image mask) referenced by CSS. */
function SvgDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="luces-organic-mask" clipPathUnits="objectBoundingBox">
          <path d="M0.09,0.08 C0.26,-0.01 0.6,0.02 0.85,0.05 C0.97,0.07 1,0.2 0.995,0.42 C0.99,0.66 1.01,0.88 0.9,0.95 C0.72,1.02 0.38,0.99 0.15,0.95 C0.03,0.93 0,0.8 0.005,0.6 C0.01,0.38 -0.02,0.15 0.09,0.08 Z" />
        </clipPath>
      </defs>
    </svg>
  )
}

/** Scroll to top (or to a #hash) and move focus to <main> on route change. */
function RouteEffects() {
  const { pathname, hash } = useLocation()
  const first = useRef(true)

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    }
    if (first.current) {
      first.current = false
      return
    }
    document.getElementById('main')?.focus({ preventScroll: true })
  }, [pathname, hash])

  return null
}

function PageFallback() {
  return <div className="min-h-[80vh] bg-luces-midnight" aria-hidden="true" />
}

export function PageLayout() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SvgDefs />
      <RouteEffects />
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Suspense fallback={<PageFallback />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </>
  )
}
