import { useId, useRef, useState } from 'react'
import { useNeurologyCourses } from '../data/neurologyCourseApi.js'

// Lead / enquiry form. Used in two places, both rendering this one component:
//   - Contact page (pages/Contact.jsx)
//   - "Enquire Now" modal opened from the Navbar (components/EnquiryModal.jsx)
// Field styles and validation rules match the old Contact and Sign Up forms.

const inputClass =
  'w-full rounded-lg border bg-white px-4 py-3 text-sm text-ink placeholder:text-slate-400 outline-none focus:ring-2 transition'
const inputOk = 'border-slate-300 focus:border-teal-brand focus:ring-teal-brand/25'
const inputError = 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
// Optional leading +, then 10–15 digits once spaces, dashes, dots and brackets are removed.
const PHONE_RE = /^\+?\d{10,15}$/

// TODO: confirm this list with the MGA team (and match the backend's accepted values).
const QUALIFICATIONS = ['MBBS', 'BDS', 'MD / MS / DNB', 'DM / MCh / DrNB', 'Other']

const EMPTY = { name: '', email: '', phone: '', country: '', course: '', qualification: '' }

function validate({ name, email, phone, country, course, qualification }) {
  const errors = {}
  if (name.trim().length < 2) errors.name = 'Please enter your full name.'
  if (!email.trim()) errors.email = 'Please enter your email address.'
  else if (!EMAIL_RE.test(email.trim())) errors.email = 'Please enter a valid email address.'
  if (!phone.trim()) errors.phone = 'Please enter your mobile number.'
  else if (!PHONE_RE.test(phone.replace(/[\s\-.()]/g, '')))
    errors.phone = 'Please enter a valid mobile number (10–15 digits).'
  if (country.trim().length < 2) errors.country = 'Please enter your country.'
  if (!course.trim()) errors.course = 'Please choose a course or programme.'
  if (!qualification) errors.qualification = 'Please choose your highest qualification.'
  return errors
}

function EnquiryForm({ submitLabel = 'Submit Enquiry' }) {
  const baseId = useId()
  const formRef = useRef(null)
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [website, setWebsite] = useState('') // honeypot: humans never see or fill this
  const [sending, setSending] = useState(false)
  const [submitError, setSubmitError] = useState('')
  // Course names come from the same live course list as the Courses page (read-only).
  // If it can't load, the Course field falls back to a text box.
  const { status: coursesStatus, courses } = useNeurologyCourses()

  const update = (field) => (e) => {
    setValues((v) => ({ ...v, [field]: e.target.value }))
    setErrors((errs) => (errs[field] ? { ...errs, [field]: undefined } : errs))
    if (submitError) setSubmitError('')
  }

  // POSTs to the shared MGA enquiry backend. '/api/enquiry' is same-origin: this site's Nginx
  // proxies /api/ to the backend. Field names must match what the backend validates (same as
  // Gastroenterology's ApplyForm). Both the Contact page and the Navbar modal use this handler.
  const handleSubmit = async (e) => {
    e.preventDefault()
    if (sending) return
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length > 0) {
      formRef.current?.querySelector('[aria-invalid="true"]')?.focus()
      return
    }

    setSending(true)
    setSubmitError('')
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          doctor_name: values.name.trim(),
          email: values.email.trim(),
          mobile_number: values.phone.trim(),
          country: values.country.trim(),
          course_programme: values.course.trim(),
          highest_qualification: values.qualification,
          website,
        }),
        signal: AbortSignal.timeout(20000),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || !data.success) {
        // Keep the entered values so the user can retry without retyping
        setSubmitError(data.error || 'Sorry, we could not send your enquiry. Please try again.')
        return
      }
      setValues(EMPTY)
      setWebsite('')
      setSubmitted(true)
    } catch {
      setSubmitError('Sorry, we could not send your enquiry. Please check your connection and try again.')
    } finally {
      setSending(false)
    }
  }

  if (submitted) {
    return (
      <div role="status" className="rounded-xl border border-teal-brand/30 bg-teal-brand/10 p-6 text-center">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-teal-brand text-ink">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </span>
        <p className="mt-4 font-display text-xl font-bold text-ink">Thank you, we&apos;ll be in touch.</p>
        <p className="mt-2 text-sm text-slate-600">A counsellor will contact you shortly about your enquiry.</p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-5 rounded-sm text-sm font-semibold text-teal-ink underline decoration-transparent underline-offset-4 transition-colors hover:decoration-teal-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-brand"
        >
          Send another enquiry
        </button>
      </div>
    )
  }

  const field = (name, label, props = {}, options = null) => {
    const id = `${baseId}-${name}`
    const errorId = `${id}-error`
    const error = errors[name]
    const shared = {
      id,
      name,
      value: values[name],
      onChange: update(name),
      required: true,
      'aria-invalid': error ? 'true' : 'false',
      'aria-describedby': error ? errorId : undefined,
    }
    return (
      <div>
        <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink">
          {label}
        </label>
        {options ? (
          <select {...shared} className={`${inputClass} ${error ? inputError : inputOk} ${values[name] ? '' : 'text-slate-400'}`} {...props}>
            <option value="" disabled>
              {props.disabled ? 'Loading…' : 'Select…'}
            </option>
            {options.map((o) => (
              <option key={o} value={o} className="text-ink">
                {o}
              </option>
            ))}
          </select>
        ) : (
          <input {...shared} className={`${inputClass} ${error ? inputError : inputOk}`} {...props} />
        )}
        {error && (
          <p id={errorId} className="mt-1.5 text-xs text-rose-600">
            {error}
          </p>
        )}
      </div>
    )
  }

  const courseOptions =
    coursesStatus === 'error' ? null : coursesStatus === 'loading' ? [] : courses.map((c) => c.title).filter(Boolean)

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="relative grid grid-cols-1 gap-4 sm:grid-cols-2">
      {/* Honeypot (same as Gastroenterology's ApplyForm): off-screen and out of the tab order; the API
          silently discards submissions where it's filled. Its name avoids "website"/"url" so browser
          autofill and password managers don't fill it for real visitors. Sent to the API as `website`. */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-px w-px overflow-hidden">
        <label>
          Leave this empty
          <input
            type="text"
            name="hp_check_field"
            tabIndex={-1}
            autoComplete="off"
            data-lpignore="true"
            data-1p-ignore="true"
            data-form-type="other"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </label>
      </div>
      <div className="sm:col-span-2">{field('name', 'Doctor Name', { type: 'text', autoComplete: 'name' })}</div>
      {field('email', 'Email', { type: 'email', autoComplete: 'email' })}
      {field('phone', 'Mobile Number', { type: 'tel', autoComplete: 'tel', inputMode: 'tel' })}
      {field('country', 'Country', { type: 'text', autoComplete: 'country-name' })}
      {courseOptions
        ? field('course', 'Course / Programme', { disabled: coursesStatus === 'loading' }, courseOptions)
        : field('course', 'Course / Programme', { type: 'text' })}
      <div className="sm:col-span-2">{field('qualification', 'Highest Qualification', {}, QUALIFICATIONS)}</div>
      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={sending}
          aria-busy={sending}
          className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-teal-brand px-7 text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-cyan-glow hover:shadow-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-brand focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-75 disabled:hover:translate-y-0"
        >
          {sending ? (
            <>
              <span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-ink/30 border-t-ink motion-reduce:animate-none" />
              Sending…
            </>
          ) : (
            <>
              {submitLabel}
              <svg viewBox="0 0 20 20" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 10h12 M11 5l5 5-5 5" />
              </svg>
            </>
          )}
        </button>
        <div aria-live="polite">
          {submitError && (
            <p role="alert" className="mt-3 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
              {submitError}
            </p>
          )}
        </div>
      </div>
    </form>
  )
}

export default EnquiryForm
