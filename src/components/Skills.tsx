import { skillGroups } from '../data/portfolio'
import Card from './Card'
import Section from './Section'
import Tags from './Tags'

export default function Skills() {
  return (
    <Section id="skills" eyebrow="Skills & technologies" title="My tech stack">
      <div className="grid gap-5 sm:grid-cols-2">
        {skillGroups.map((group) => (
          <Card key={group.title}>
            <h3 className="mb-4 font-semibold">{group.title}</h3>
            <Tags items={group.items} />
          </Card>
        ))}
      </div>
    </Section>
  )
}
