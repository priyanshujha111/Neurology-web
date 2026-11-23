// JSON-LD structured data for the Home page. Rendered by <SEO jsonLd={...} /> in NeurologyHome.
// The domain comes from VITE_SITE_URL (src/config/site.js), so nothing here is hardcoded to it.
// Course names, descriptions and prices come from neurologyCourses.js and the FAQ text from
// homeFaqs.js, the same data the visible page uses, so the markup always matches the page.
import { SITE_URL } from '../config/site.js'
import { trendingNeurologyCourses } from './neurologyCourses.js'
import { homeFaqs } from './homeFaqs.js'

const HOME = `${SITE_URL}/`
const ORG_ID = `${SITE_URL}/#organization`
const org = { '@id': ORG_ID }

// Keep in sync with the doctors listed on the Home page (NeurologyHome.jsx).
const facultyNames = ['Dr Sumit', 'Dr Ritik', 'Dr Ronak', 'Dr Amit']

// imagesBySlug = { [course slug]: absolute image URL } from the course API, once it has loaded.
// A Course only gets an "image" when its URL is absolute (http/https); otherwise it is left out.
const isAbsoluteUrl = (url) => typeof url === 'string' && /^https?:\/\//i.test(url)

export function buildHomeMainSchema(imagesBySlug = {}) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'EducationalOrganization',
        '@id': ORG_ID,
        name: 'Medical Global Academy',
        alternateName: 'MGA Neurology',
        url: HOME,
        logo: `${SITE_URL}/logo.png`,
        parentOrganization: {
          '@type': 'Organization',
          name: 'Medical Global Academy',
          url: 'https://medicalglobalacademy.com/',
        },
        sameAs: [
          'https://www.facebook.com/medicalglobalacademy1',
          'https://www.instagram.com/medicalglobalacademy/',
          'https://www.linkedin.com/company/medical-global-academy/',
          'https://www.youtube.com/@MedicalGlobalAcademy',
          'https://x.com/MGA_Courses',
        ],
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: '+91-93100-27474',
          contactType: 'admissions',
          email: 'support@medicalglobalacademy.com',
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: HOME,
        name: 'Medical Global Academy — Neurology',
        publisher: org,
      },
      ...trendingNeurologyCourses.map((course) => ({
        '@type': 'Course',
        '@id': `${SITE_URL}/#${course.schemaId}`,
        name: course.title,
        description: course.schemaDescription,
        ...(isAbsoluteUrl(imagesBySlug[course.slug]) ? { image: imagesBySlug[course.slug] } : {}),
        provider: org,
        offers: {
          '@type': 'Offer',
          category: 'Registration Fee',
          price: String(course.price),
          priceCurrency: 'INR',
          availability: 'https://schema.org/InStock',
        },
        hasCourseInstance: {
          '@type': 'CourseInstance',
          courseMode: 'online',
        },
      })),
      ...facultyNames.map((name) => ({
        '@type': 'Person',
        name,
        jobTitle: 'Neurologist, Faculty',
        worksFor: org,
      })),
      {
        '@type': 'EducationalOccupationalCredential',
        '@id': `${SITE_URL}/#credential`,
        name: 'CPD & ACTD Accredited Neurology Certification',
        credentialCategory: 'Certificate',
        recognizedBy: [
          { '@type': 'Organization', name: 'CPD Standards Office' },
          { '@type': 'Organization', name: 'American Council of Training and Development (ACTD)' },
        ],
      },
    ],
  }
}

// Without course images (before the API has loaded, or if it fails)
export const homeMainSchema = buildHomeMainSchema()

export const homeFaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: homeFaqs.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
}
