import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { siteConfig } from '../data/siteConfig'

interface MetaOptions {
  title?: string
  description: string
  image?: string | null
  type?: 'website' | 'article' | 'event'
  /** JSON-LD object; only pass when every fact in it is verified. */
  structuredData?: Record<string, unknown> | null
}

function setMeta(attr: 'name' | 'property', key: string, value: string | null) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!value) {
    el?.remove()
    return
  }
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', value)
}

function setCanonical(href: string | null) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!href) {
    link?.remove()
    return
  }
  if (!link) {
    link = document.createElement('link')
    link.rel = 'canonical'
    document.head.appendChild(link)
  }
  link.href = href
}

/**
 * Client-side page metadata. Search engines that run JavaScript will see it;
 * most social link-preview bots will NOT — see README › SEO for production options.
 */
export function useDocumentMeta({ title, description, image, type = 'website', structuredData }: MetaOptions) {
  const { pathname } = useLocation()

  useEffect(() => {
    const fullTitle = title ? `${title} · LUCES at Cabrillo` : `LUCES · ${siteConfig.tagline}`
    document.title = fullTitle
    const url = siteConfig.siteUrl ? `${siteConfig.siteUrl}${pathname}` : null
    const img = image ?? siteConfig.ogImage
    const absImg = img && siteConfig.siteUrl ? `${siteConfig.siteUrl}${img}` : null

    setMeta('name', 'description', description)
    setMeta('property', 'og:title', fullTitle)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:type', type === 'event' ? 'website' : type)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:image', absImg)
    setMeta('name', 'twitter:title', fullTitle)
    setMeta('name', 'twitter:description', description)
    setCanonical(url)

    const existing = document.getElementById('luces-structured-data')
    existing?.remove()
    if (structuredData) {
      const script = document.createElement('script')
      script.type = 'application/ld+json'
      script.id = 'luces-structured-data'
      script.textContent = JSON.stringify(structuredData)
      document.head.appendChild(script)
    }
  }, [title, description, image, type, structuredData, pathname])
}
