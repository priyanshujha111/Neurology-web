// Single source of truth for the site's domain and SEO defaults.
// The domain comes from VITE_SITE_URL in .env (change it there, then restart `npm run dev`).

export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://YOUR-DOMAIN.com')
  .trim()
  .replace(/\/+$/, '')

export const SITE_NAME = 'Medical Global Academy'
export const DEFAULT_TITLE = 'Neurology Courses | Medical Global Academy'
export const DEFAULT_DESCRIPTION =
  'Online fellowship, PG diploma and certificate courses in neurology from Medical Global Academy, taught by practising neurologists.'

export const ROBOTS_INDEX = 'index, follow'
export const ROBOTS_NOINDEX = 'noindex, nofollow'
// Public pages that should stay out of search results but whose links should still be followed
// (Terms, Privacy, Refund Policy, HTML Sitemap).
export const ROBOTS_NOINDEX_FOLLOW = 'noindex, follow'

// Any route starting with one of these gets "noindex, nofollow", even if the page forgets
// to pass `noindex`. None of these routes exist yet (login/sign-up are modals today).
export const PRIVATE_PATH_PREFIXES = ['/admin', '/dashboard', '/panel', '/login', '/signup', '/sign-up', '/account']

export function isPrivatePath(pathname = '/') {
  const path = pathname.toLowerCase()
  return PRIVATE_PATH_PREFIXES.some((prefix) => path === prefix || path.startsWith(`${prefix}/`))
}

// Absolute canonical URL for a path: no query string, no hash, no duplicate slashes, and no
// trailing slash (except the home page, which is "https://domain.com/").
export function canonicalUrl(path = '/') {
  let clean = String(path).split(/[?#]/)[0].replace(/\/{2,}/g, '/')
  if (!clean.startsWith('/')) clean = `/${clean}`
  if (clean.length > 1) clean = clean.replace(/\/+$/, '')
  return `${SITE_URL}${clean}`
}
