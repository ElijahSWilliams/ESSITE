import emailjs from '@emailjs/browser'
import { useState, type FormEvent } from 'react'
import './Contact.css'

const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
const isConfigured = Boolean(serviceId && templateId && publicKey)

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!isConfigured || status === 'sending') {
      return
    }

    const form = event.currentTarget
    setStatus('sending')

    try {
      await emailjs.sendForm(serviceId, templateId, form, { publicKey })
      form.reset()
      setStatus('success')
    } catch (error) {
      console.error('Failed to send contact message:', error)
      setStatus('error')
    }
  }

  return (
    <section className="contact" id="contact">
      <div className="contact-content">
        <div className="contact-introduction">
          <h2>Get in touch</h2>
          <p>Have a question about IEPs or need help knowing where to start? Share a message below.</p>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <label htmlFor="contact-name">Name</label>
          <input id="contact-name" name="name" type="text" autoComplete="name" required />

          <label htmlFor="contact-email">Email</label>
          <input id="contact-email" name="email" type="email" autoComplete="email" required />

          <label htmlFor="contact-message">Message</label>
          <textarea id="contact-message" name="message" rows={5} required />

          <button type="submit" disabled={!isConfigured || status === 'sending'}>
            {status === 'sending' ? 'Sending...' : 'Send message'}
          </button>
          <p className="contact-notice" role="status" aria-live="polite">
            {!isConfigured && 'The contact form is not configured yet.'}
            {isConfigured && status === 'success' && 'Your message has been sent.'}
            {isConfigured && status === 'error' && 'Your message could not be sent. Please try again.'}
          </p>
        </form>
      </div>
    </section>
  )
}
