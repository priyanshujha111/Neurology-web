// Links shared by the Footer and the Sitemap page, so both always point to the same places.
// Only routes that exist in App.jsx.

export const EMAIL = 'support@medicalglobalacademy.com'
export const PHONE_DISPLAY = '+91 93100 27474'
export const PHONE_HREF = 'tel:+919310027474'
export const MAIN_SITE_URL = 'https://medicalglobalacademy.com/'
// MGA's LinkedIn company page (Footer, Contact, Sitemap page, home "Latest from LinkedIn").
// The JSON-LD in aboutSchema.js and homeSchema.js uses the same URL.
export const LINKEDIN_URL = 'https://www.linkedin.com/company/medical-global-academy/'

// Shown in the Footer and on the Courses page; keep the wording identical in both
export const DISCLAIMER =
  'Professional skill-development programs; not a government postgraduate degree or NEET-PG seat.'

// Course-type filter pages: /courses/<slug>. `type` is the API's own value (what the Courses
// page filters on); `slug` is the clean URL segment. `legacySlug` is the old singular URL
// (/courses/fellowship), which now redirects to the plural one.
// Both slugs are reserved: no course detail page may use them (they share the /courses/:slug
// pattern with course pages). Course slugs all look like "fellowship-in-...", so they don't
// clash; scripts/generate-sitemap.mjs warns if the API ever returns one that does.
// This file has no imports, so the sitemap script (Node) can import it too.
export const COURSE_TYPES = [
  { type: 'Fellowship', slug: 'fellowships', legacySlug: 'fellowship' },
  { type: 'Pg Diploma', slug: 'pg-diplomas', legacySlug: 'pg-diploma' },
  { type: 'Certificate', slug: 'certificates', legacySlug: 'certificate' },
]

// Every reserved /courses/<segment> (current and old type slugs)
export const RESERVED_COURSE_SLUGS = COURSE_TYPES.flatMap((t) => [t.slug, t.legacySlug])

// Any type -> a URL-safe form ("Pg Diploma" -> "pg-diploma"); used to compare types
export const typeSlug = (type) =>
  String(type)
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

// The COURSE_TYPES entry for a type, matched case-insensitively ("PG Diploma" == "Pg Diploma")
const findType = (type) => COURSE_TYPES.find((t) => typeSlug(t.type) === typeSlug(type))

// "/courses/fellowships" etc. for a type; a type not in COURSE_TYPES falls back to its typeSlug
export const coursesOfType = (type) => `/courses/${findType(type)?.slug ?? typeSlug(type)}`

// Route segment -> the API type, or undefined when it isn't a course-type slug (i.e. a course page)
export const typeFromSlug = (slug) => COURSE_TYPES.find((t) => t.slug === slug)?.type

// Old singular segment ("fellowship") -> the new path ("/courses/fellowships"), or null
export const pathFromLegacySlug = (slug) => {
  const match = COURSE_TYPES.find((t) => t.legacySlug === slug)
  return match ? `/courses/${match.slug}` : null
}

// Old links were /courses?type=Fellowship; returns the new path for a ?type= value, or null
export const legacyTypePath = (value) => {
  const match = findType(value || '')
  return match ? `/courses/${match.slug}` : null
}

// True for /courses and /courses/<type slug> (the same list page, only the filter differs).
// Old singular slugs count too, so their redirect doesn't jump the page.
export const isCourseListPath = (pathname) => {
  const path = pathname.replace(/\/+$/, '') || '/'
  if (path === '/courses') return true
  const m = /^\/courses\/([^/]+)$/.exec(path)
  return Boolean(m && (typeFromSlug(m[1]) || pathFromLegacySlug(m[1])))
}

export const mainPages = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/courses', label: 'Courses' },
  { to: '/doctor', label: 'Doctors' },
  { to: '/contact', label: 'Contact' },
]

// The legal pages; LegalLayout shows these as "Related policies"
export const legalPolicies = [
  { to: '/terms', label: 'Terms & Conditions' },
  { to: '/privacy', label: 'Privacy Policy' },
  { to: '/refund-policy', label: 'Refund Policy' },
]

// Footer bottom bar
export const legalLinks = [...legalPolicies, { to: '/sitemap', label: 'Sitemap' }]

// Brand colors; LinkedIn uses its dark-mode blue because #0A66C2 is too
// low-contrast on dark backgrounds. Icons are always drawn on a dark circle.
export const socials = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/medicalglobalacademy/',
    color: '#e4405f',
    path: 'M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.2-4.35-2.62-6.78-6.98-6.98C15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z',
  },
  {
    label: 'LinkedIn',
    href: LINKEDIN_URL,
    color: '#70b5f9',
    path: 'M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z',
  },
  {
    label: 'X',
    href: 'https://x.com/MGA_Courses',
    color: '#ffffff',
    path: 'M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64z',
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/@MedicalGlobalAcademy',
    color: '#ff0000',
    path: 'M23.5 6.2a2.98 2.98 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6a2.98 2.98 0 0 0-2.1 2.1A31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 2.98 2.98 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a2.98 2.98 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.5V8.5l6.4 3.5-6.4 3.5z',
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/medicalglobalacademy1',
    color: '#1877f2',
    path: 'M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z',
  },
]
