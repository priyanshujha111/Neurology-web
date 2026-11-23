// Home "Trending Courses": picked from the live API by slug, in this order.
// The slugs are real neurology courses from the API (checked 27 Oct 2026).
//
// title, description and price here are the Home page / SEO copy and win over the API values on
// the Home cards (the API spells the names "Pg Diploma ..." and "Certificate In ..."). The fee
// shown on the card still comes from the API and falls back to `price` if the API has none.
// The same entries feed the Course JSON-LD (src/data/homeSchema.js), so names and prices match
// everywhere. The Courses page reads the API directly and is not affected by this file.
//
// schemaDescription is the shorter description used in the Course structured data.
// TODO: confirm which courses to feature and the badge labels (TRENDING / TOP / NEW) with the MGA team.
// "fellowship-in-neurology" is the only neurology course the API marks as a top course.
export const trendingNeurologyCourses = [
  {
    slug: 'fellowship-in-neurology',
    schemaId: 'fellowship-neurology',
    badge: 'TOP',
    badgeClass: 'bg-teal-brand/10 text-teal-ink ring-1 ring-teal-brand/30',
    title: 'Fellowship in Neurology',
    price: 50000,
    description:
      "The Fellowship in Neurology from Medical Global Academy (MGA) is an advanced professional program designed for medical graduates and practising doctors seeking in-depth, case-based neurology training. Covering stroke, epilepsy, headache, movement disorders and neuromuscular disease, it's one of our most comprehensive neurology training programs for building specialist-level expertise.",
    schemaDescription:
      'An advanced professional program for medical graduates and practising doctors seeking in-depth, case-based neurology training covering stroke, epilepsy, headache, movement disorders and neuromuscular disease.',
  },
  {
    slug: 'pg-diploma-in-clinical-neurology',
    schemaId: 'pg-diploma-clinical-neurology',
    badge: 'TRENDING',
    badgeClass: 'bg-violet-brand/10 text-indigo-deep ring-1 ring-violet-brand/25',
    title: 'PG Diploma in Clinical Neurology',
    price: 50000,
    description:
      'The PG Diploma in Clinical Neurology from Medical Global Academy (MGA) is an advanced professional skill-development program for post-MBBS doctors. This clinical neurology course blends structured online learning with practical EEG and EMG interpretation, making it one of our most popular online neurology courses for working professionals.',
    schemaDescription:
      'An advanced professional skill-development program for post-MBBS doctors, blending structured online learning with practical EEG and EMG interpretation.',
  },
  {
    slug: 'certificate-in-neurology',
    schemaId: 'certificate-neurology',
    badge: 'NEW',
    badgeClass: 'bg-cyan-glow/25 text-indigo-deep ring-1 ring-cyan-glow/60',
    title: 'Certificate in Neurology',
    price: 20000,
    description:
      'Neurology is a specialized branch of medicine focused on the diagnosis and treatment of disorders related to the brain, spine and nervous system. This certificate is a focused entry point among our neurology courses for doctors, ideal for professionals seeking a foundational, globally recognised credential in clinical neurology.',
    schemaDescription:
      'A foundational, globally recognised credential in clinical neurology — the diagnosis and treatment of disorders related to the brain, spine and nervous system.',
  },
]
