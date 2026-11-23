import { useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { useLocation } from 'react-router-dom'
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  ROBOTS_INDEX,
  ROBOTS_NOINDEX,
  canonicalUrl,
  isPrivatePath,
} from '../config/site.js'

// index.html has fallback title/description/robots tags (marked data-seo-fallback) for crawlers
// that don't run JavaScript. Helmet adds this page's own tags to <head> while rendering; this
// effect runs after that, and removes only the fallbacks, so each tag appears exactly once.
function useRemoveFallbackTags() {
  useEffect(() => {
    document.head.querySelectorAll('[data-seo-fallback]').forEach((el) => el.remove())
  }, [])
}

// JSON for a <script> tag. "<" is escaped so text such as "</script>" can never close the tag
// early; JSON parsers read < back as "<". Apostrophes and ₹ need no escaping in JSON.
function toJsonLd(data) {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}

/**
 * Per-page <head> tags. Render it once in every page component.
 *
 * @param {string}  [title]       Browser tab / search result title
 * @param {string}  [description] Meta description
 * @param {string}  [canonical]   Path for the canonical URL, e.g. "/courses". Defaults to the
 *                                current route. Query string and hash are always stripped.
 * @param {boolean} [noindex]     true = "noindex, nofollow" (private and 404 pages). Routes in
 *                                PRIVATE_PATH_PREFIXES (src/config/site.js) get it automatically.
 * @param {object[]} [jsonLd]     Structured data objects; each becomes its own
 *                                <script type="application/ld+json"> in <head>.
 */
function SEO({ title = DEFAULT_TITLE, description = DEFAULT_DESCRIPTION, canonical, noindex = false, jsonLd = [] }) {
  const { pathname } = useLocation()
  const hidden = noindex || isPrivatePath(pathname)
  useRemoveFallbackTags()

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={hidden ? ROBOTS_NOINDEX : ROBOTS_INDEX} />
      <link rel="canonical" href={canonicalUrl(canonical ?? pathname)} />
      {jsonLd.map((data, i) => (
        <script key={i} type="application/ld+json">
          {toJsonLd(data)}
        </script>
      ))}
    </Helmet>
  )
}

export default SEO
