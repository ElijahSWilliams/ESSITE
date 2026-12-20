import emailjs from '@emailjs/browser'
import { useState, type ChangeEvent, type FormEvent } from 'react'
import './Contact.css'


export default function Contact() {
  //variables 
const [formData, setFormData] = useState({
  name: '',
  email: '',
  message: ''
});  

//Service ID: service_l51fdya
//Template ID: template_j8cdvco
//Public Key: YOUR_PUBLIC_KEY

//Functions
const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
  setFormData({
    ...formData, 
    [e.target.name]: e.target.value
  })
}

const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
  e.preventDefault();

    emailjs
      .send(
        "service_l51fdya",
        "template_j8cdvco",
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
        },
        "7cLF-__xOxAdeOZ_d"
      )
      .then(() => {
        alert("Sent");
        setFormData({ name: "", email: "", message: "" });
      })
      .catch((err) => {
        console.error(err);
        alert("Send Failed!");
      });
  };

  return (
    <section className="contact" id="contact">
      <div className="contact-content">
        <div className="contact-introduction">
          <h2>Get in touch</h2>
          <p>Have a question about IEPs or need help knowing where to start? Share a message below.</p>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <label htmlFor="contact-name">Name</label>
          <input id="contact-name" name="name" type="text" autoComplete="name" required value={formData.name} onChange={handleChange} />

          <label htmlFor="contact-email">Email</label>
          <input id="contact-email" name="email" type="email" autoComplete="email" required value={formData.email} onChange={handleChange} />

          <label htmlFor="contact-message">Message</label>
          <textarea id="contact-message" name="message" rows={5} required value={formData.message} onChange={handleChange} />

          <button type="submit" disabled={!formData.name || !formData.email || !formData.message}>
            Send
          </button>
          <p className="contact-notice" role="status" aria-live="polite">
          </p>
        </form>
      </div>
    </section>
  )

}