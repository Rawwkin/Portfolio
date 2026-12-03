import { journey } from '../data/portfolio'
import Card from './Card'
import Section from './Section'
import Tags from './Tags'

export default function Journey() {
  return (
    <Section id="journey" eyebrow="Career journey" title="My Career Journey">
      <ol className="space-y-5">
        {journey.map((item) => (
          <li key={item.label}>
            <Card className="grid items-start gap-4 md:grid-cols-[10rem_1fr] md:gap-5">
              <p className="justify-self-start rounded-full bg-soft px-3.5 py-1.5 text-sm font-bold text-accent">{item.label}</p>
              <div>
                <h3 className="text-lg font-bold">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{item.text}</p>
                {item.tags.length > 0 && <div className="mt-4"><Tags items={item.tags} /></div>}
              </div>
            </Card>
          </li>
        ))}
      </ol>
    </Section>
  )
}
