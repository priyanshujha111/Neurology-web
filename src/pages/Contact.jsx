import { Link } from 'react-router-dom'
import { EMAIL, PHONE_DISPLAY, PHONE_HREF, socials } from '../data/siteLinks.js'
import SEO from '../components/SEO.jsx'
import EnquiryForm from '../components/EnquiryForm.jsx'

// Contact page. Phone, email and social links come from data/siteLinks.js (the same source as
// the Footer and Sitemap), so they are never hard-coded here.

const gradientDark = 'bg-linear-to-r from-teal-brand to-cyan-glow bg-clip-text text-transparent'

const icons = {
  phone:
    'M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z',
  mail: 'M3 5h18v14H3z M3 7l9 6 9-6',
  external: 'M7 17L17 7 M8 7h9v9',
}

function Icon({ path, className = 'h-5 w-5', strokeWidth = 1.8 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  )
}

// Thin teal line + small caps label, as on the About page
function Eyebrow({ children }) {
  return (
    <span className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-teal-brand">
      <span aria-hidden="true" className="h-px w-8 bg-teal-brand sm:w-12" />
      {children}
    </span>
  )
}

const focusRingDark =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-brand focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-deep'

// Phone / email row on the dark details card
function ContactRow({ icon, label, href, children }) {
  return (
    <li>
      <a
        href={href}
        className={`group flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.04] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-teal-brand/50 hover:bg-white/[0.07] ${focusRingDark}`}
      >
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-teal-brand/15 text-teal-brand ring-1 ring-teal-brand/40 transition-colors duration-300 group-hover:bg-teal-brand group-hover:text-ink">
          <Icon path={icon} />
        </span>
        <span className="min-w-0">
          <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-slate-300">{label}</span>
          <span className="mt-0.5 block break-words font-display text-base font-semibold text-white sm:text-lg">
            {children}
          </span>
        </span>
      </a>
    </li>
  )
}

// Right-hand card: the shared lead form (same component as the Navbar's Enquire Now modal)
function ContactForm() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-card sm:p-8">
      <h2 className="font-display text-2xl font-bold tracking-tight text-ink md:text-3xl">Enquire Now</h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        Ask about a program, eligibility or enrolment and our team will get back to you.
      </p>
      <div className="mt-6">
        <EnquiryForm />
      </div>
    </div>
  )
}

function Contact() {
  return (
    <div className="font-body text-body">
      <SEO
        title="Contact Us | Medical Global Academy"
        description="Contact Medical Global Academy about neurology fellowships and certificate courses: call, email or send us a message."
        canonical="/contact"
      />
      {/* 1. Hero (same dark base, dot grid and heading scale as About) */}
      <section className="relative overflow-hidden bg-neuro-dark text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 dot-grid-dark" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_70%_at_20%_30%,color-mix(in_srgb,var(--color-teal-brand)_18%,transparent),transparent_70%)]"
        />
        <div className="relative mx-auto max-w-[1140px] px-4 pt-5 pb-16 sm:px-6 md:pt-8 md:pb-20 lg:pt-10">
          <div className="motion-safe:animate-fade-up">
            <Eyebrow>Contact Us</Eyebrow>
          </div>
          <h1 className="mt-6 max-w-3xl font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.25rem] motion-safe:animate-fade-up [animation-delay:100ms]">
            Get in Touch
            <span className={`block ${gradientDark}`}>with Our Team</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 md:text-lg motion-safe:animate-fade-up [animation-delay:200ms]">
            Questions about a Fellowship, PG Diploma or Certificate in neurology? Call, email or send
            us a message and we&apos;ll help you find the right program.
          </p>
        </div>
      </section>

      {/* 2. Details + form */}
      <section className="relative overflow-hidden bg-page py-16 md:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 dot-grid-light" />
        <div className="relative mx-auto grid max-w-[1140px] grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-[5fr_7fr] lg:gap-10">
          {/* Left: contact details + socials, on the same indigo-to-violet card as "Credibility & Recognition" */}
          <aside className="relative overflow-hidden rounded-xl border border-violet-brand/30 bg-linear-to-br from-indigo-deep from-40% to-violet-brand p-6 text-white shadow-glow sm:p-8 lg:self-start">
            <h2 className="font-display text-2xl font-semibold">Contact details</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Talk to a counsellor about programs, fees and eligibility.
            </p>

            <ul className="mt-6 space-y-3">
              <ContactRow icon={icons.phone} label="Phone" href={PHONE_HREF}>
                {PHONE_DISPLAY}
              </ContactRow>
              <ContactRow icon={icons.mail} label="Email" href={`mailto:${EMAIL}`}>
                {/* Break after the @ (not mid-word) on narrow screens */}
                {EMAIL.split('@')[0]}@<wbr />
                {EMAIL.split('@')[1]}
              </ContactRow>
            </ul>

            <h3 className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-teal-brand">Follow us</h3>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 min-[420px]:grid-cols-2">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Medical Global Academy on ${s.label} (opens in a new tab)`}
                    className={`group flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:border-teal-brand/50 hover:bg-white/[0.07] ${focusRingDark}`}
                  >
                    {/* Brand-coloured icon on a dark circle, as in the Footer */}
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-indigo-deep">
                      <svg viewBox="0 0 24 24" fill={s.color} aria-hidden="true" focusable="false" className="h-4 w-4">
                        <path d={s.path} />
                      </svg>
                    </span>
                    <span className="flex-1">{s.label}</span>
                    <Icon
                      path={icons.external}
                      className="h-4 w-4 text-teal-brand/60 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-teal-brand"
                      strokeWidth={2}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </aside>

          {/* Right: enquiry form */}
          <ContactForm />
        </div>

        <p className="relative mx-auto mt-10 max-w-[1140px] px-4 text-center text-sm text-slate-600 sm:px-6">
          Looking for a course first?{' '}
          <Link
            to="/courses"
            className="rounded-sm font-semibold text-teal-ink underline decoration-transparent underline-offset-4 transition-colors hover:decoration-teal-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-brand"
          >
            Browse all programs
          </Link>
        </p>
      </section>
    </div>
  )
}

export default Contact
