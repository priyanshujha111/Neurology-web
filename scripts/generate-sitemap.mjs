// Generates the SEO files in public/ (Vite copies them into dist/ on build):
//   public/sitemap.xml        one <url> per public page + every neurology course detail page
//   public/sitemap_index.xml  sitemap index that points at sitemap.xml
//   public/robots.txt         crawl rules + Sitemap line
//
// Runs automatically before every build ("prebuild" in package.json). Run it alone with:
//   npm run sitemap
//
// Domain: VITE_SITE_URL from .env (the same value src/config/site.js uses for canonical URLs).
// SITE_URL=... overrides it for one run. Falls back to https://neurologycoursess.com.
// Needs Node 20.12+ (process.loadEnvFile and built-in fetch).
//
// If the course API can't be reached, the course detail pages are left out and the build
// carries on; the static pages are always written.

import { writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
// Same filter the site uses (including EXCLUDE_SLUGS), so the sitemap lists exactly the
// courses the site shows. Edit the course lists there, not here.
import { API_URL, isNeurology } from '../src/data/courseFilter.js'
// Course-type filter pages (/courses/fellowships etc.), same list the site routes on
import { COURSE_TYPES, RESERVED_COURSE_SLUGS } from '../src/data/siteLinks.js'

const FALLBACK_SITE_URL = 'https://neurologycoursess.com'
const API_TIMEOUT_MS = 15000

// Public routes from src/App.jsx. Keep in sync when a page is added or removed.
// Not listed: /courses/:slug (added from the API below) and "*" (404, noindex).
const STATIC_PAGES = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/about', changefreq: 'monthly', priority: '0.8' },
  { path: '/doctor', changefreq: 'monthly', priority: '0.8' },
  { path: '/courses', changefreq: 'weekly', priority: '0.8' },
  // Course-type filter pages: /courses/fellowships, /courses/pg-diplomas, /courses/certificates
  // (from COURSE_TYPES in src/data/siteLinks.js; the old singular URLs only redirect, so
  // they are not listed)
  ...COURSE_TYPES.map((t) => ({ path: `/courses/${t.slug}`, changefreq: 'weekly', priority: '0.7' })),
  { path: '/contact', changefreq: 'monthly', priority: '0.8' },
  { path: '/sitemap', changefreq: 'monthly', priority: '0.3' },
  { path: '/terms', changefreq: 'yearly', priority: '0.3' },
  { path: '/privacy', changefreq: 'yearly', priority: '0.3' },
  { path: '/refund-policy', changefreq: 'yearly', priority: '0.3' },
]
const COURSE_CHANGEFREQ = 'weekly'
const COURSE_PRIORITY = '0.7'

const escapeXml = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')

// --- Domain -----------------------------------------------------------------------------------

try {
  process.loadEnvFile(fileURLToPath(new URL('../.env', import.meta.url)))
} catch {
  // no .env file: use SITE_URL / the fallback
}

let siteUrl = (process.env.SITE_URL || process.env.VITE_SITE_URL || '').trim().replace(/\/+$/, '')
if (!/^https?:\/\/[^/]+$/.test(siteUrl)) {
  if (siteUrl) console.warn(`[sitemap] Ignoring invalid site URL "${siteUrl}".`)
  console.warn(`[sitemap] VITE_SITE_URL not set; using ${FALLBACK_SITE_URL}`)
  siteUrl = FALLBACK_SITE_URL
}

// Same rules as canonicalUrl() in src/config/site.js: home is "https://domain/", every other
// page has no trailing slash.
function absoluteUrl(path) {
  let clean = String(path).replace(/\/{2,}/g, '/')
  if (!clean.startsWith('/')) clean = `/${clean}`
  if (clean.length > 1) clean = clean.replace(/\/+$/, '')
  return `${siteUrl}${clean}`
}

// --- Course detail pages ------------------------------------------------------------------------

async function fetchCourseSlugs() {
  try {
    const res = await fetch(API_URL, { signal: AbortSignal.timeout(API_TIMEOUT_MS) })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const data = await res.json()
    const list = Array.isArray(data) ? data : Array.isArray(data?.data) ? data.data : []
    return [...new Set(list.filter(isNeurology).map((c) => c.slug).filter(Boolean))]
  } catch (error) {
    console.warn(`[sitemap] Course API unavailable (${error.message}); course detail pages skipped.`)
    return []
  }
}

// --- Build the files -----------------------------------------------------------------------------

const lastmod = new Date().toISOString().slice(0, 10) // build date, YYYY-MM-DD
const allSlugs = await fetchCourseSlugs()

// A course whose slug equals a filter URL (e.g. "fellowships") could never be opened: the
// site shows the filter page there. Leave it out and say so, so it can be fixed in the API.
const clashing = allSlugs.filter((slug) => RESERVED_COURSE_SLUGS.includes(slug))
if (clashing.length) {
  console.warn(`[sitemap] Course slug(s) clash with course-type URLs and were skipped: ${clashing.join(', ')}`)
}
const slugs = allSlugs.filter((slug) => !RESERVED_COURSE_SLUGS.includes(slug))

const entries = [
  ...STATIC_PAGES,
  ...slugs.map((slug) => ({
    path: `/courses/${encodeURIComponent(slug)}`,
    changefreq: COURSE_CHANGEFREQ,
    priority: COURSE_PRIORITY,
  })),
]

const sitemapXml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...entries.map((e) =>
    [
      '  <url>',
      `    <loc>${escapeXml(absoluteUrl(e.path))}</loc>`,
      `    <lastmod>${lastmod}</lastmod>`,
      `    <changefreq>${e.changefreq}</changefreq>`,
      `    <priority>${e.priority}</priority>`,
      '  </url>',
    ].join('\n'),
  ),
  '</urlset>',
  '',
].join('\n')

const sitemapIndexXml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  '  <sitemap>',
  `    <loc>${escapeXml(`${siteUrl}/sitemap.xml`)}</loc>`,
  `    <lastmod>${lastmod}</lastmod>`,
  '  </sitemap>',
  '</sitemapindex>',
  '',
].join('\n')

// robots.txt is rewritten on every run with exactly these lines (the existing rules are kept).
const robotsTxt = [
  'User-agent: *',
  'Allow: /',
  'Disallow: /wp-admin/',
  'Allow: /wp-admin/admin-ajax.php',
  '',
  `Sitemap: ${siteUrl}/sitemap_index.xml`,
  '',
].join('\n')

const publicDir = new URL('../public/', import.meta.url)
await writeFile(new URL('sitemap.xml', publicDir), sitemapXml)
await writeFile(new URL('sitemap_index.xml', publicDir), sitemapIndexXml)
await writeFile(new URL('robots.txt', publicDir), robotsTxt)

console.log(
  `[sitemap] ${siteUrl}: wrote public/sitemap.xml (${entries.length} URLs, ${slugs.length} courses), ` +
    'public/sitemap_index.xml, public/robots.txt',
)
