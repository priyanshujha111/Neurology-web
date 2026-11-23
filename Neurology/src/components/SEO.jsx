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
 */
function SEO({ title = DEFAULT_TITLE, description = DEFAULT_DESCRIPTION, canonical, noindex = false }) {
  const { pathname } = useLocation()
  const hidden = noindex || isPrivatePath(pathname)

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={hidden ? ROBOTS_NOINDEX : ROBOTS_INDEX} />
      <link rel="canonical" href={canonicalUrl(canonical ?? pathname)} />
    </Helmet>
  )
}

export default SEO
