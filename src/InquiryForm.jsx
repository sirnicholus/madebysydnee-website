'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { limits, validateInquiry } from '../shared/inquiry.js'
import { Arrow } from './Marks.jsx'

export function InquiryForm() {
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')
  const id = useRef(null)
  const heading = useRef(null)
  const pending = useRef(false)
  useEffect(() => {
    if (status === 'received') heading.current.focus()
  }, [status])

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
  return <section className="inquiry" aria-labelledby="inquiry-title">
    <h2 id="inquiry-title" ref={heading} tabIndex={-1}>{status === 'received' ? 'Inquiry received.' : 'Your inquiry'}</h2>
    <div role="status" aria-live="polite">
      {status === 'received' ? <p className="body-copy">Thank you. Your request is with the studio. This is an inquiry, not a confirmed appointment.</p> :
        status === 'sending' ? 'Sending your inquiry…' : null}
    </div>
    {status === 'received' ? <Link className="text-link inquiry-success" href="/">Back to the studio <Arrow /></Link> :
      <form onSubmit={submit} onChange={() => { id.current = null; setError('') }}>
        <label>Your name<input name="name" autoComplete="name" required maxLength={limits.name} readOnly={status === 'sending'} /></label>
        <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={limits.email} readOnly={status === 'sending'} /></label>
        <label>Your message<textarea name="message" rows="3" required maxLength={limits.message} readOnly={status === 'sending'} /></label>
        {error && <p role="alert">{error}</p>}
        <button type="submit" className="book-button" disabled={status === 'sending'}>Send inquiry <Arrow /></button>
      </form>}
  </section>
}
