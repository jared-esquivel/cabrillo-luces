import { Link } from 'react-router-dom'
import { footerNav, siteConfig } from '../../data/siteConfig'
import { WaveEdge } from '../graphics/WaveDivider'
import { RadiantStar } from '../graphics/RadiantStar'
import { Arrow } from '../ui/Arrow'
import { asset } from '../../utils/asset'

/** Affiliation logo on a white plate (both logos ship with white backgrounds). */
function LogoLink({ href, src, alt, width, height }: { href: string; src: string; alt: string; width: number; height: number }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex h-16 items-center rounded-xl bg-white px-4 transition-opacity hover:opacity-90"
    >
      <img src={asset(src)} alt={alt} width={width} height={height} loading="lazy" className="h-10 w-auto" />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer data-surface="dark" className="relative text-white">
      {/* Wave overlaps the bottom of whatever section precedes the footer. */}
      <WaveEdge fill="var(--luces-midnight)" variant="c" className="-mt-[var(--wave-height)] relative" />
      <div className="relative -mt-px overflow-hidden bg-luces-midnight pb-10 pt-12 lg:pt-16">
        <RadiantStar className="pointer-events-none absolute -right-20 top-10 w-[22rem] text-white/[0.04]" />

        <div className="container-luces relative">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Link to="/" className="inline-block font-display text-[clamp(4.5rem,3rem+7vw,9rem)] font-bold leading-[0.85] tracking-[-0.06em]">
                LUCES<span className="text-luces-sunrise">.</span>
              </Link>
              <p className="mt-6 max-w-md text-lg text-white/80">{siteConfig.fullName}.</p>
              <p className="mt-3 text-sm font-medium text-white/70">{siteConfig.affiliation}</p>
            </div>

            <div className="grid grid-cols-2 gap-10 lg:col-span-6 lg:grid-cols-3">
              {footerNav.map((group) => (
                <nav key={group.title} aria-label={group.title}>
                  <h2 className="font-display text-lg font-semibold text-luces-sunrise">{group.title}</h2>
                  <ul className="mt-5 space-y-3">
                    {group.items.map((item) => (
                      <li key={item.label}>
                        {item.external ? (
                          <a href={item.to} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1.5 text-white/80 transition-colors hover:text-white">
                            <span className="link-underline">{item.label}</span>
                            <Arrow className="h-4 w-4" />
                            <span className="sr-only"> (opens in a new tab)</span>
                          </a>
                        ) : (
                          <Link to={item.to} className="group inline-flex text-white/80 transition-colors hover:text-white">
                            <span className="link-underline">{item.label}</span>
                          </Link>
                        )}
                      </li>
                    ))}
                  </ul>
                </nav>
              ))}

              <div className="col-span-2 lg:col-span-1">
                <h2 className="font-display text-lg font-semibold text-luces-sunrise">Follow</h2>
                {siteConfig.socials.length > 0 ? (
                  <ul className="mt-5 space-y-3">
                    {siteConfig.socials.map((s) => (
                      <li key={s.url}>
                        <a href={s.url} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1.5 text-white/80 hover:text-white">
                          <span className="link-underline">{s.label}</span>
                          <Arrow className="h-4 w-4" />
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-5 text-sm leading-relaxed text-white/70">Official chapter social channels will appear here once confirmed.</p>
                )}
              </div>
            </div>
          </div>

          <div className="mt-16 flex flex-col gap-8 border-t border-white/10 pt-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-3" aria-label="Affiliations">
              <LogoLink href={siteConfig.shpeUrl} src="/images/branding/shpe-logo.png" alt="SHPE" width={986} height={311} />
              <LogoLink href={siteConfig.cabrilloUrl} src="/images/branding/cabrillo-logo.png" alt="Cabrillo College" width={412} height={220} />
            </div>
            <div className="text-sm text-white/70 lg:text-right">
              <p>Cabrillo College · SHPE Collegiate Chapter</p>
              <p className="mt-1">© {year} LUCES. Student-run chapter website.</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
