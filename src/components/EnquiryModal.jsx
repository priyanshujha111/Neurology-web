import { useEffect, useId, useRef } from 'react'
import { createPortal } from 'react-dom'
import EnquiryForm from './EnquiryForm.jsx'

// "Enquire Now" popup opened from the Navbar. Renders the same EnquiryForm as the Contact page.

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

// Only mounted while open, so the form starts empty every time the modal opens.
function EnquiryDialog({ onClose }) {
  const dialogRef = useRef(null)
  const baseId = useId()

  // Esc closes, Tab stays inside the dialog, page scroll is locked,
  // and focus goes back to whatever opened the modal.
  useEffect(() => {
    const dialog = dialogRef.current
    const prevFocus = document.activeElement

    const onKey = (e) => {
      if (e.key === 'Escape') {
        onClose()
        return
      }
      if (e.key !== 'Tab' || !dialog) return
      const items = dialog.querySelectorAll(FOCUSABLE)
      if (items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]
      if (!dialog.contains(document.activeElement)) {
        e.preventDefault()
        first.focus()
      } else if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    dialog?.querySelector('input')?.focus()
    document.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      if (prevFocus instanceof HTMLElement && document.contains(prevFocus)) prevFocus.focus()
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/60 backdrop-blur-sm px-4"
      // mousedown, not click, so a text selection dragged out of the dialog doesn't close it
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${baseId}-title`}
        className="relative max-h-[calc(100dvh-2rem)] w-full max-w-[560px] overflow-y-auto rounded-xl border border-slate-200 bg-white p-6 shadow-card font-body sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-ink transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-brand"
        >
          ✕
        </button>

        <h2 id={`${baseId}-title`} className="pr-10 font-display text-2xl font-bold text-ink md:text-3xl">
          Enquire Now
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Share your details and a counsellor will help you choose the right neurology program.
        </p>

        <div className="mt-6">
          <EnquiryForm />
        </div>
      </div>
    </div>
  )
}

function EnquiryModal({ open, onClose }) {
  if (!open) return null
  return createPortal(<EnquiryDialog onClose={onClose} />, document.body)
}

export default EnquiryModal
