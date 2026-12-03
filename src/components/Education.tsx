import { GraduationCap } from 'lucide-react'
import { education } from '../data/portfolio'
import Card from './Card'
import Section from './Section'

export default function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Academic background">
      <Card className="flex items-start gap-4">
        <span className="rounded-xl bg-soft p-3 text-accent"><GraduationCap aria-hidden /></span>
        <div>
          <h3 className="text-lg font-bold">{education.degree}</h3>
          <p className="text-muted">{education.school}</p>
        </div>
      </Card>
    </Section>
  )
}
