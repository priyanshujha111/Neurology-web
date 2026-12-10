import { useId, useMemo, useState } from 'react'
import { Link, Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import CourseCard, { CourseCardSkeleton, Icon, StatePanel } from '../components/CourseCard.jsx'
import { COUNSELLOR_TEL, buttonOutline, buttonPrimary, icons } from '../components/courseUi.js'
import FaqSection from '../components/FaqSection.jsx'
import { typeLabel, useNeurologyCourses } from '../data/neurologyCourseApi.js'
import { neurologyFaqs } from '../data/neurologyFaqs.js'
import { DISCLAIMER, coursesOfType, legacyTypePath, typeFromSlug } from '../data/siteLinks.js'
import SEO from '../components/SEO.jsx'

// Per filter page: /courses and each /courses/<type slug> page has its own <head> (title,
// description; the canonical is the page's own URL) and its own hero heading and intro.
// heading = [plain words, highlighted words]
const CLOSING = 'Choose a program to see its details and fees, or talk to a counsellor for guidance.'
const SEO_ALL = {
  title: 'Neurology Courses | Medical Global Academy',
  description:
    'Browse online neurology fellowships, PG diplomas and certificate courses from Medical Global Academy. Compare duration, fees and start dates.',
  canonical: '/courses',
  heading: ['Neurology', 'Courses'],
  intro: `Fellowships, PG Diplomas and Certificates in neurology from Medical Global Academy. ${CLOSING}`,
}
const SEO_BY_TYPE = {
  Fellowship: {
    title: 'Neurology Fellowship Courses | Medical Global Academy',
    description:
      'Browse online neurology fellowships from Medical Global Academy. Compare duration, fees and start dates.',
    heading: ['Neurology', 'Fellowships'],
    intro: `Online fellowships in neurology from Medical Global Academy. ${CLOSING}`,
  },
  'Pg Diploma': {
    title: 'Neurology PG Diploma Courses | Medical Global Academy',
    description:
      'Browse online neurology PG diplomas from Medical Global Academy. Compare duration, fees and start dates.',
    heading: ['Neurology', 'PG Diplomas'],
    intro: `Online PG Diplomas in neurology from Medical Global Academy. ${CLOSING}`,
  },
  Certificate: {
    title: 'Neurology Certificate Courses | Medical Global Academy',
    description:
      'Browse online neurology certificate courses from Medical Global Academy. Compare duration, fees and start dates.',
    heading: ['Neurology', 'Certificates'],
    intro: `Online certificate courses in neurology from Medical Global Academy. ${CLOSING}`,
  },
}

// Filter buttons follow this order; any other type from the API is added after these.
const TYPE_ORDER = ['Fellowship', 'Pg Diploma', 'Certificate']
const rank = (type) => {
  const i = TYPE_ORDER.indexOf(type)
  return i === -1 ? TYPE_ORDER.length : i
}

const ALL = 'All'

// Old ?type=Fellowship links (may be indexed or shared) -> /courses/fellowships. An unknown
// ?type= value goes to /courses. Rendered before the list so the old URL never shows.
function Course() {
  const [searchParams] = useSearchParams()
  if (searchParams.has('type')) {
    const next = new URLSearchParams(searchParams)
    next.delete('type')
    const rest = next.toString()
    const path = legacyTypePath(searchParams.get('type')) ?? '/courses'
    return <Navigate replace to={rest ? `${path}?${rest}` : path} />
  }
  return <CourseList />
}

function CourseList() {
  const { status, courses, retry } = useNeurologyCourses()
  const navigate = useNavigate()
  // App.jsx's /courses/* route sends /courses and /courses/<type slug> here ("*" = the slug,
  // without a trailing slash)
  const slug = (useParams()['*'] || '').replace(/\/+$/, '')
  const [query, setQuery] = useState('')
  const searchId = useId()

  const types = useMemo(
    () => [...new Set(courses.map((c) => c.type).filter(Boolean))].sort((a, b) => rank(a) - rank(b)),
    [courses]
  )

  // The type filter lives in the path (/courses/fellowships), so refresh, the back button and
  // shared links all work. A type with no courses in the loaded data falls back to All
  // (with a note once the data has loaded).
  const slugType = slug ? typeFromSlug(slug) : undefined
  const matchedType = slugType ? types.find((t) => t.toLowerCase() === slugType.toLowerCase()) : undefined
  const type = matchedType ?? ALL
  const unknownType = status === 'ready' && slugType && !matchedType ? slugType : ''

  // Each tab is its own URL, so Back/Forward step through the tabs
  const pathOf = (t) => (t === ALL ? '/courses' : coursesOfType(t))
  const selectType = (t) => {
    if (t === type) return
    navigate(pathOf(t))
  }

  // Head and hero follow the URL (not the loaded data), so they are right from the first paint
  const seo = slugType
    ? { ...(SEO_BY_TYPE[slugType] ?? SEO_ALL), canonical: coursesOfType(slugType) }
    : SEO_ALL

  const countByType = useMemo(() => {
    const counts = { [ALL]: courses.length }
    for (const c of courses) counts[c.type] = (counts[c.type] || 0) + 1
    return counts
  }, [courses])

  const q = query.trim().toLowerCase()
  const filtered = courses.filter(
    (c) => (type === ALL || c.type === type) && (!q || c.title.toLowerCase().includes(q))
  )
  const clearFilters = () => {
    selectType(ALL)
    setQuery('')
  }

  const ready = status === 'ready'
  // Filters only make sense while loading (shown disabled) or when there are courses to filter
  const showFilters = status === 'loading' || (ready && courses.length > 0)

  return (
    <div className="font-body text-body">
      <SEO title={seo.title} description={seo.description} canonical={seo.canonical} />
      {/* Hero */}
      <section className="relative overflow-hidden bg-neuro-dark text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 dot-grid-dark" />
        <div className="relative mx-auto max-w-6xl px-4 pt-10 pb-14 sm:px-6 md:pt-14 md:pb-20">
          <div className="flex items-center gap-3 motion-safe:animate-fade-up">
            <span className="h-px w-8 shrink-0 bg-teal-brand sm:w-12" />
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-brand">Courses</span>
          </div>
          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl motion-safe:animate-fade-up [animation-delay:100ms]">
            {seo.heading[0]}{' '}
            <span className="bg-linear-to-r from-teal-brand to-cyan-glow bg-clip-text text-transparent">
              {seo.heading[1]}
            </span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 md:text-lg motion-safe:animate-fade-up [animation-delay:200ms]">
            {seo.intro}
          </p>
          <p className="mt-5 max-w-2xl rounded-lg border border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs leading-relaxed text-slate-300/90 sm:text-[13px] motion-safe:animate-fade-up [animation-delay:250ms]">
            {DISCLAIMER}
          </p>
        </div>
      </section>

      {/* Filters + list */}
      <section className="bg-page py-12 md:py-16" aria-labelledby={`${searchId}-heading`}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 id={`${searchId}-heading`} className="sr-only">
            Browse neurology courses
          </h2>

          {showFilters && (
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              {/* Tabs are real links to the filter URLs (/courses, /courses/fellowships, ...), so
                  they can be opened in a new tab and crawled. Inactive while the list loads. */}
              <nav aria-label="Filter by course type" className="flex flex-wrap gap-2">
                {[ALL, ...types].map((t) => {
                  const active = type === t
                  return (
                    <Link
                      key={t}
                      to={pathOf(t)}
                      aria-current={active ? 'page' : undefined}
                      aria-disabled={!ready || undefined}
                      tabIndex={ready ? undefined : -1}
                      onClick={(e) => {
                        if (!ready || active) e.preventDefault()
                      }}
                      className={`inline-flex h-10 items-center gap-2 rounded-lg border px-4 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-brand focus-visible:ring-offset-2 ${
                        ready ? '' : 'pointer-events-none cursor-not-allowed opacity-60'
                      } ${
                        active
                          ? 'border-indigo-deep bg-indigo-deep text-white'
                          : 'border-slate-300 bg-white text-slate-700 hover:border-teal-brand hover:text-teal-ink'
                      }`}
                    >
                      {t === ALL ? 'All' : typeLabel(t)}
                      {ready && (
                        <span className={`text-xs font-medium ${active ? 'text-white/80' : 'text-slate-500'}`}>
                          {countByType[t] || 0}
                        </span>
                      )}
                    </Link>
                  )
                })}
              </nav>

              <div className="relative w-full lg:max-w-xs">
                <label htmlFor={searchId} className="sr-only">
                  Search courses by title
                </label>
                <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-500">
                  <Icon path={icons.search} className="h-4 w-4" />
                </span>
                <input
                  id={searchId}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  disabled={!ready}
                  placeholder="Search by course title"
                  className="h-10 w-full rounded-lg border border-slate-300 bg-white pr-3 pl-9 text-sm text-ink placeholder:text-slate-500 transition focus:border-teal-brand focus:ring-2 focus:ring-teal-brand/25 focus:outline-none disabled:opacity-60"
                />
              </div>
            </div>
          )}

          {/* Live count for screen readers and sighted users */}
          <p role="status" aria-live="polite" className="mt-5 min-h-5 text-sm text-slate-600">
            {status === 'loading' && 'Loading courses…'}
            {ready && courses.length > 0 && `Showing ${filtered.length} of ${courses.length} courses`}
          </p>

          {unknownType && courses.length > 0 && (
            <p className="mt-3 rounded-lg border border-cyan-glow/60 bg-cyan-glow/15 px-4 py-3 text-sm text-indigo-deep">
              No {typeLabel(unknownType)} courses are listed right now. Showing all courses.
            </p>
          )}

          <div className="mt-6">
            {status === 'loading' && (
              <div aria-busy="true" className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 6 }, (_, i) => (
                  <CourseCardSkeleton key={i} />
                ))}
              </div>
            )}

            {status === 'error' && (
              <StatePanel
                title="We couldn't load the courses"
                actions={
                  <>
                    <button type="button" onClick={retry} className={buttonPrimary}>
                      Try again
                    </button>
                    <a href={COUNSELLOR_TEL} className={buttonOutline}>
                      <Icon path={icons.phone} className="h-4 w-4" />
                      Call a counsellor
                    </a>
                  </>
                }
              >
                Please check your connection and try again, or call us on +91 9310027474.
              </StatePanel>
            )}

            {ready && courses.length === 0 && (
              <StatePanel
                icon={icons.book}
                title="No neurology courses right now"
                actions={
                  <Link to="/contact" className={buttonPrimary}>
                    <Icon path={icons.phone} className="h-4 w-4" />
                    Contact Us
                  </Link>
                }
              >
                Please check back soon, or talk to a counsellor about upcoming programs.
              </StatePanel>
            )}

            {ready && courses.length > 0 && filtered.length === 0 && (
              <StatePanel
                icon={icons.search}
                title="No courses match your filters"
                actions={
                  <button type="button" onClick={clearFilters} className={buttonPrimary}>
                    Clear filters
                  </button>
                }
              >
                Try another course type or a shorter search term.
              </StatePanel>
            )}

            {ready && filtered.length > 0 && (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filtered.map((course) => (
                  <CourseCard key={course.slug} course={course} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <FaqSection
        variant="dark"
        defaultOpen={0}
        title="Frequently asked questions from our students"
        items={neurologyFaqs}
      />
    </div>
  )
}

export default Course
