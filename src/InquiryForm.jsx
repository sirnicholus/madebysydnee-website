import { useEffect, useRef, useState } from 'react'
import { limits, validateInquiry } from '../shared/inquiry.js'
import { Arrow } from './Marks.jsx'

export function InquiryForm({ dialogRef }) {
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')
  const id = useRef(null)
  const heading = useRef(null)
  const pending = useRef(false)
  useEffect(() => {
    if (status === 'received' && dialogRef.current.open) heading.current.focus()
  }, [status, dialogRef])

  async function submit(event) {
    event.preventDefault()
    if (pending.current) return
    const form = event.currentTarget
    const validation = validateInquiry(Object.fromEntries(new FormData(form)))
    if (validation.error) {
      setError(validation.error)
      form.elements.namedItem(validation.field)?.focus()
      return
    }
    pending.current = true
    setStatus('sending')
    setError('')
    try {
      id.current ??= crypto.randomUUID()
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...validation.fields, id: id.current }),
        signal: AbortSignal.timeout(15000),
      })
      const data = await response.json()
      if (!response.ok || data.received !== true) throw new Error()
      form.reset()
      setStatus('received')
    } catch {
      setError('We couldn’t confirm receipt. Your details are still here; please try again.')
      setStatus('idle')
    } finally { pending.current = false }
  }
  const reset = () => {
    if (status === 'received') { setStatus('idle'); id.current = null }
    setError('')
  }
  return <dialog ref={dialogRef} className="inquiry" aria-labelledby="inquiry-title" onClose={reset}>
    <div className="inquiry-top"><span className="eyebrow">MBS / Booking desk</span><button type="button" className="close-button" aria-label="Close inquiry" onClick={() => dialogRef.current.close()}>×</button></div>
    <h2 id="inquiry-title" ref={heading} tabIndex={-1}>{status === 'received' ? 'Inquiry received.' : 'Book your ritual'}</h2>
    <div role="status" aria-live="polite">
      {status === 'received' ? <p className="body-copy">Thank you. Your request is with the studio. This is an inquiry, not a confirmed appointment.</p> :
        status === 'sending' ? 'Sending your inquiry…' : <p className="body-copy">Tell the studio what you have in mind. All fields are required.</p>}
    </div>
    {status === 'received' ? <button className="text-link inquiry-success" onClick={() => dialogRef.current.close()}>Back to the studio <Arrow /></button> :
      <form onSubmit={submit} onChange={() => { id.current = null; setError('') }}>
        <label>Your name<input name="name" autoComplete="name" required maxLength={limits.name} readOnly={status === 'sending'} /></label>
        <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={limits.email} readOnly={status === 'sending'} /></label>
        <label>Your message<textarea name="message" rows="3" required maxLength={limits.message} readOnly={status === 'sending'} /></label>
        {error && <p role="alert">{error}</p>}
        <button type="submit" className="book-button" disabled={status === 'sending'}>Send inquiry <Arrow /></button>
      </form>}
  </dialog>
}
