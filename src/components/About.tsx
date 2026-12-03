import { profile } from '../data/portfolio'
import Section from './Section'

export default function About() {
  return (
    <Section id="about" eyebrow="About me" title="Learning by building">
      <p className="max-w-3xl text-lg leading-relaxed text-muted">{profile.summary}</p>
    </Section>
  )
}
