// Which courses from the MGA course-list API belong on the neurology site.
// Single source of truth, shared by the site (src/data/neurologyCourseApi.js) and the sitemap
// generator (scripts/generate-sitemap.mjs). Plain JavaScript, no React or Vite-only imports,
// so Node can import it directly.

export const API_URL = 'https://24x7.medicalglobalacademy.com/api/course-list'

// Matched against the course NAME and SLUG only. The API's category is unreliable (e.g.
// "Fellowship in Pediatric Neurology" is tagged Orthopedic) and many general medicine
// descriptions mention neurology in passing, so neither is used.
export const NEURO_RE =
  /neuro|epilep|stroke|headache|migraine|parkinson|dementia|\beeg\b|\bemg\b|\bncv\b|movement[- ]disorder/i

// Force a course in, whatever the keywords say (slugs).
export const INCLUDE_SLUGS = []

// Force a course out (slugs). These match "neuro" but are surgery or radiology programs rather
// than clinical neurology. Hidden from the Courses page, the home page, the HTML sitemap and
// sitemap.xml; opening /courses/<slug> directly shows the not-found page.
export const EXCLUDE_SLUGS = [
  'fellowship-in-neurosurgery',
  'fellowship-in-pediatric-neurosurgery',
  'fellowship-in-neuroendoscopy',
  'fellowship-in-neuroradiology',
]

export function isNeurology(course) {
  const slug = course?.slug || ''
  if (EXCLUDE_SLUGS.includes(slug)) return false
  if (INCLUDE_SLUGS.includes(slug)) return true
  // Hyphens become spaces so slug words hit the \b word boundaries (e.g. "certificate-in-eeg")
  return NEURO_RE.test(course?.name || '') || NEURO_RE.test(slug.replace(/-/g, ' '))
}
