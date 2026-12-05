/**
 * Resolve a file in `public/` (e.g. "/images/x.jpg") against Vite's base URL,
 * so the site works both at a domain root and under a sub-path such as
 * GitHub Pages' https://<user>.github.io/<repo>/.
 */
export function asset(path: string): string
export function asset(path: string | null | undefined): string | null | undefined
export function asset(path: string | null | undefined) {
  if (!path || /^(?:[a-z]+:)?\/\//i.test(path) || path.startsWith('data:')) return path
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
}
