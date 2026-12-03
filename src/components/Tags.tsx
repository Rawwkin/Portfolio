import TechIcon from './TechIcon'

export default function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-card px-3 py-2 text-sm font-semibold shadow-xs">
          <TechIcon name={item} />
          {item}
        </li>
      ))}
    </ul>
  )
}
