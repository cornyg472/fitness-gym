import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react'
import { contact } from '../data'
import { Socials } from './ui'

export default function Contact({ message }) {
  // No backend needed: submitting opens the visitor's email app with the details filled in.
  const send = (e) => {
    e.preventDefault()
    const d = Object.fromEntries(new FormData(e.currentTarget))
    const body = `${d.message}\n\nName: ${d.name}\nEmail: ${d.email}\nPhone: ${d.phone}`
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent('Gym enquiry')}&body=${encodeURIComponent(body)}`
  }
  return (
    <section id="contact" className="py-24">
      <div className="wrap grid gap-12 md:grid-cols-2">
        <div className="space-y-5">
          <h2 className="h2">Contact us</h2>
          {[[Phone, contact.phone], [Mail, contact.email], [MapPin, contact.location]].map(([Icon, text]) => (
            <p key={text} className="flex gap-3"><Icon className="shrink-0 text-volt" aria-hidden="true" />{text}</p>
          ))}
          <a className="btn" href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noreferrer"><MessageCircle className="mr-2 inline" size={20} />Chat on WhatsApp</a>
          <Socials />
        </div>
        <form onSubmit={send} className="space-y-4">
          {[['name', 'text', 'Name'], ['email', 'email', 'Email'], ['phone', 'tel', 'Phone']].map(([name, type, label]) => (
            <label key={name} className="block font-semibold">{label}<input className="field mt-1" name={name} type={type} autoComplete={type === 'text' ? 'name' : type} required /></label>
          ))}
          <label className="block font-semibold">Message<textarea key={message} defaultValue={message} className="field mt-1" name="message" rows="4" required /></label>
          <button className="btn w-full">Send by email</button>
        </form>
      </div>
    </section>
  )
}
