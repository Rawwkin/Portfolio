import { ArrowUpRight, FlaskConical } from 'lucide-react'
import { profile, projects, thesis } from '../data/portfolio'
import Card from './Card'
import Section from './Section'
import Tags from './Tags'

export default function Projects() {
  return (
    <Section id="projects" eyebrow="Projects" title="Selected work">
      <div className="grid gap-5 lg:grid-cols-3">
        {projects.map((project) => (
          <Card key={project.name} className="flex flex-col">
            <h3 className="text-xl font-bold">{project.name}</h3>
            <p className="mb-4 text-sm font-medium text-muted">{project.subtitle}</p>
            <ul className="mb-6 list-disc space-y-2 pl-4 text-sm leading-relaxed text-muted">
              {project.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
            <div className="mt-auto"><Tags items={project.tags} /></div>
          </Card>
        ))}
      </div>
      <Card className="mt-5">
        <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-accent"><FlaskConical size={17} aria-hidden />Research · Thesis</p>
        <h3 className="text-xl font-bold">{thesis.title}</h3>
        <p className="mt-3 max-w-3xl leading-relaxed text-muted">{thesis.description}</p>
      </Card>
      <a href={profile.github} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-1 font-semibold text-accent hover:underline">
        View my GitHub<ArrowUpRight size={18} aria-hidden />
      </a>
    </Section>
  )
}
