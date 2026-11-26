import { createPortal } from 'react-dom'
import { Helmet } from 'react-helmet-async'
import { useLocation } from 'react-router-dom'
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  ROBOTS_INDEX,
  ROBOTS_NOINDEX,
  ROBOTS_NOINDEX_FOLLOW,
  canonicalUrl,
  isPrivatePath,
} from '../config/site.js'

// index.html carries fallback title/description/robots/canonical tags (marked data-seo-fallback)
// for crawlers that don't run JavaScript. Once the app runs, <SEO /> renders the real ones,
// so the fallbacks are removed first to avoid duplicate canonical/robots tags.
if (typeof document !== 'undefined') {
  document.querySelectorAll('[data-seo-fallback]').forEach((el) => el.remove())
}

/**
 * Per-page <head> tags. Render it once in every page component.
 *
 * @param {string}  [title]       Browser tab / search result title
 * @param {string}  [description] Meta description
 * @param {string}  [canonical]   Path for the canonical URL, e.g. "/courses". Defaults to the
 *                                current route. Query string and hash are always stripped.
 * @param {boolean} [noindex]     true = "noindex, nofollow" (private pages). Routes listed in
 *                                PRIVATE_PATH_PREFIXES (src/config/site.js) get it automatically.
 * @param {boolean} [noindexFollow] true = "noindex, follow" (public pages kept out of search
 *                                results whose links should still be crawled, e.g. legal pages).
 * @param {object|object[]} [jsonLd] Schema.org object(s); each becomes its own
 *                                <script type="application/ld+json"> in <head>, on this page only.
 *                                (Pass a module-level constant so the object isn't rebuilt each render.)
 */
function SEO({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  canonical,
  noindex = false,
  noindexFollow = false,
  jsonLd,
}) {
  const { pathname } = useLocation()
  const hidden = noindex || isPrivatePath(pathname)
  const robots = hidden ? ROBOTS_NOINDEX : noindexFollow ? ROBOTS_NOINDEX_FOLLOW : ROBOTS_INDEX
  const schemas = jsonLd ? [].concat(jsonLd) : []

  const head = (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={robots} />
      <link rel="canonical" href={canonicalUrl(canonical ?? pathname)} />
    </Helmet>
  )

  // JSON-LD goes into <head> through a portal. On React 19, react-helmet-async renders <script>
  // tags in place (React only hoists title/meta/link), so they would end up in <body>.
  // The portal also removes them when the page unmounts, so they never leak onto other routes.
  if (!schemas.length || typeof document === 'undefined') return head

  return (
    <>
      {head}
      {createPortal(
        schemas.map((schema, i) => (
          <script
            key={i}
            type="application/ld+json"
            // "<" is escaped so no string value can close the script tag early
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
          />
        )),
        document.head,
      )}
    </>
  )
}

export default SEO
