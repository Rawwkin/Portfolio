import { Send } from 'lucide-react'
import type { FormEvent } from 'react'
import { profile } from '../data/portfolio'
import Card from './Card'
import Section from './Section'
import SocialLinks from './SocialLinks'

const field = 'mt-1 w-full rounded-lg border border-line bg-card px-3 py-2.5 font-normal'

export default function Contact() {
  // No server needed: this opens the visitor's own email app with the message filled in.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const subject = encodeURIComponent(String(data.get('subject')))
    const body = encodeURIComponent(`${data.get('message')}\n\n— ${data.get('name')}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  return (
    <Section id="contact" eyebrow="Contact" title="Get in touch">
      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <p className="text-lg leading-relaxed text-muted">I’d be glad to hear about opportunities to learn and contribute to real-world projects.</p>
          <dl className="mt-6 space-y-4">
            <div><dt className="text-sm text-muted">Email</dt><dd className="font-semibold break-all"><a href={`mailto:${profile.email}`}>{profile.email}</a></dd></div>
            <div><dt className="text-sm text-muted">Phone</dt><dd className="font-semibold"><a href={profile.phoneHref}>{profile.phone}</a></dd></div>
            <div><dt className="text-sm text-muted">Location</dt><dd className="font-semibold">{profile.location}</dd></div>
          </dl>
          <div className="mt-8"><SocialLinks /></div>
        </div>
        <Card>
          <form onSubmit={handleSubmit} className="space-y-4 text-sm font-medium">
            <label className="block">Your name<input name="name" required autoComplete="name" className={field} /></label>
            <label className="block">Subject<input name="subject" required className={field} /></label>
            <label className="block">Message<textarea name="message" required rows={5} className={field} /></label>
            <button type="submit" className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 font-semibold text-white hover:opacity-90">
              <Send size={17} aria-hidden />Open in email app
            </button>
          </form>
        </Card>
      </div>
    </Section>
  )
}
