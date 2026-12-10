import React, { useState } from 'react'
import { person } from './data'

export default function ContactForm() {
  const [status, setStatus] = useState('')
  const [sending, setSending] = useState(false)
  async function submit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const values = Object.fromEntries(new FormData(form))
    if (values.website) { setStatus('Unable to submit. Please use a direct contact link.'); return }
    if (['name', 'subject', 'message'].some(key => !values[key].trim())) { setStatus('Please complete all fields.'); return }
    setSending(true)
    setStatus('Sending…')
    try {
      const response = await fetch(person.contactEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(values), signal: AbortSignal.timeout(15000) })
      if (!response.ok) throw new Error('Delivery rejected')
      form.reset()
      setStatus('Message sent.')
    } catch {
      setStatus('Unable to send your message. Please try again or use a direct contact link.')
    } finally { setSending(false) }
  }
  return <form className="contact-form" onSubmit={submit} aria-label="Send a message">
    <label>Name<input name="name" autoComplete="name" required maxLength={120} /></label>
    <label>Email<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
    <label>Subject<input name="subject" required maxLength={160} /></label>
    <label>Message<textarea name="message" required rows={5} maxLength={5000} /></label>
    <div hidden><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
    <button type="submit" className="button" disabled={sending}>Send message</button>
    <p role="status">{status}</p>
  </form>
}
