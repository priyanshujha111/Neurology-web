// Shared by the Home "Meet Our Expert Doctors" section and the Doctors page.
// Colours, fonts, shadows and the blink animation come from the theme tokens in index.css,
// so the card matches the rest of the site.

// "Dr. Ambuj" -> "A", "Dr. Meet Jha" -> "MJ"
function getInitials(name = '') {
  const parts = name
    .replace(/^dr\.?\s*/i, '')
    .split(/\s+/)
    .filter(Boolean)
  if (parts.length === 0) return 'Dr'
  const first = parts[0][0]
  const last = parts.length > 1 ? parts[parts.length - 1][0] : ''
  return (first + last).toUpperCase()
}

// Small neuron: cell body, dendrites and axon
function NeuronIcon() { 
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className="shrink-0"
    >
      <path d="M12 9a2.5 2.5 0 100-5 2.5 2.5 0 000 5z M10 5L6.5 3 M14 5l3.5-2 M9.7 7.6L6 9 M14.3 7.6L18 9 M12 9v7 M12 16l-3.5 5 M12 16l3.5 5" />
    </svg>
  )
}

// Initials circle and photo share the same size, gradient and type
const avatarClasses =
  'size-21 place-items-center rounded-full bg-doctor-avatar font-display text-avatar font-bold tracking-label text-indigo-deep select-none'

// `cover` adds the indigo strip behind the avatar. Passing `onSelect` makes the
// card clickable (keyboard too); `selected` highlights it and plays the blink.
function DoctorCard({ doctor, cover = false, selected = false, onSelect }) {
  const interactive = typeof onSelect === 'function'

  const className = [
    'relative flex h-full min-w-0 flex-col items-center overflow-hidden rounded-xl border bg-white px-6 pb-7 text-center font-body text-indigo-deep transition-[transform,translate,box-shadow,border-color] duration-250 ease-standard motion-reduce:transition-none',
    // Lift + teal border + glow on hover, and permanently while selected
    selected
      ? 'border-teal-tint-55 shadow-glow motion-safe:-translate-y-1 motion-safe:animate-doctor-blink'
      : 'border-line shadow-card always-hover:border-teal-tint-55 always-hover:shadow-glow motion-safe:always-hover:-translate-y-1',
    // Optional indigo strip behind the avatar (Doctors page)
    cover ? 'pt-0 before:absolute before:inset-x-0 before:top-0 before:h-21 before:bg-doctor-cover' : 'pt-8',
    // Clickable cards (Home): teal-to-violet top bar on hover / when selected
    interactive &&
      'cursor-pointer after:absolute after:inset-x-0 after:top-0 after:h-0.75 after:bg-brand-bar after:transition-opacity after:duration-250 after:ease-standard motion-reduce:after:transition-none focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-solid focus-visible:outline-teal-brand',
    interactive && (selected ? 'after:opacity-100' : 'after:opacity-0 always-hover:after:opacity-100'),
  ]
    .filter(Boolean)
    .join(' ')

  const interactiveProps = interactive
    ? {
        role: 'button',
        tabIndex: 0,
        'aria-pressed': selected,
        onClick: onSelect,
        onKeyDown: (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            onSelect()
          }
        },
      }
    : {}

  return (
    <article className={className} {...interactiveProps}>
      <div
        className={`relative z-1 rounded-full bg-white p-1 ring-1 ring-teal-tint-40 ${cover ? 'mt-10' : ''}`}
      >
        {doctor.image ? (
          <img
            className={`block object-cover ${avatarClasses}`}
            src={doctor.image}
            alt=""
            width="84"
            height="84"
            loading="lazy"
          />
        ) : (
          <div className={`grid ${avatarClasses}`} aria-hidden="true">
            {getInitials(doctor.name)}
          </div>
        )}
      </div>

      <div className="relative z-1 mt-4 w-full flex-1">
        <h3 className="font-display text-lg leading-title font-semibold text-indigo-deep wrap-anywhere">
          {doctor.name}
        </h3>
        {doctor.department && (
          <p className="mt-2.5 inline-flex items-center gap-1.75 rounded-md bg-teal-tint-10 px-3 py-1.5 text-chip font-semibold text-teal-ink">
            <NeuronIcon />
            <span>{doctor.department}</span>
          </p>
        )}
      </div>

      <div className="mt-5 mb-4.5 h-px w-full bg-fade-line" aria-hidden="true" />

      <p className="inline-flex max-w-full flex-wrap justify-center gap-1.5 rounded-md border border-dashed border-teal-tint-50 bg-white px-3 py-1.5 text-chip-sm font-normal text-muted">
        <span>Faculty ID:</span>
        <strong className="font-semibold tracking-label text-indigo-deep wrap-anywhere">
          {doctor.facultyId}
        </strong>
      </p>
    </article>
  )
}

export default DoctorCard
