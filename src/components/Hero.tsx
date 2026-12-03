import { Download, Mail, MapPin } from 'lucide-react'
import photo from '../assets/tahsin.jpg'
import { profile } from '../data/portfolio'
import SocialLinks from './SocialLinks'

export default function Hero() {
  return (
    <section id="home" className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 sm:px-8 sm:py-20 md:grid-cols-[1.3fr_1fr]">
      <div>
        <p className="inline-block rounded-full border border-line bg-card px-4 py-1.5 text-sm font-medium text-accent">{profile.role}</p>
        <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl">Hi, I’m {profile.name}</h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
          Computer Science &amp; Engineering at International Islamic University Chittagong. I build backend projects with{' '}
          <strong className="text-ink">TypeScript, Express.js, Prisma and PostgreSQL</strong>.
        </p>
        <p className="mt-4 flex items-center gap-2 text-sm text-muted"><MapPin size={16} aria-hidden />{profile.location}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#contact" className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 font-semibold text-white hover:opacity-90">
            <Mail size={18} aria-hidden />Contact me
          </a>
          <a href={profile.resume} download className="inline-flex items-center gap-2 rounded-lg border border-line bg-card px-5 py-3 font-semibold hover:border-accent">
            <Download size={18} aria-hidden />Download CV
          </a>
        </div>
        <div className="mt-8"><SocialLinks /></div>
      </div>
      <img
        src={photo}
        alt={`Portrait of ${profile.name}`}
        width={900}
        height={900}
        className="mx-auto aspect-square w-full max-w-sm rounded-3xl border border-line object-cover"
      />
    </section>
  )
}
