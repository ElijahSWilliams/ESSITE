import './Contact.css'

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-content">
        <div className="contact-introduction">
          <h2>Get in touch</h2>
          <p>Have a question about IEPs or need help knowing where to start? Share a message below.</p>
        </div>
        <form className="contact-form" onSubmit={(event) => event.preventDefault()}>
          <label htmlFor="contact-name">Name</label>
          <input id="contact-name" name="name" type="text" autoComplete="name" />

          <label htmlFor="contact-email">Email</label>
          <input id="contact-email" name="email" type="email" autoComplete="email" />

          <label htmlFor="contact-message">Message</label>
          <textarea id="contact-message" name="message" rows={5} />

          <button type="submit" disabled>Send message</button>
          <p className="contact-notice">This form is a preview and cannot send messages yet.</p>
        </form>
      </div>
    </section>
  )
}
