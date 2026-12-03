import { Blocks, BrainCircuit, CreditCard, Database, Infinity as InfinityIcon, KeyRound, type LucideIcon } from 'lucide-react'
import type { IconType } from 'react-icons'
import {
  SiC, SiCplusplus, SiCss, SiDocker, SiExpress, SiGit, SiGithub, SiGo, SiHtml5, SiJavascript,
  SiNextdotjs, SiNodedotjs, SiPostgresql, SiPostman, SiPrisma, SiReact, SiStripe, SiTypescript,
} from 'react-icons/si'

// Technology logos come from react-icons; general concepts use Lucide.
const icons: Record<string, IconType | LucideIcon> = {
  C: SiC,
  'C++': SiCplusplus,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  SQL: Database,
  HTML: SiHtml5,
  CSS: SiCss,
  'Node.js': SiNodedotjs,
  'Express.js': SiExpress,
  React: SiReact,
  'Next.js': SiNextdotjs,
  'Prisma ORM': SiPrisma,
  Prisma: SiPrisma,
  Authentication: KeyRound,
  PostgreSQL: SiPostgresql,
  Git: SiGit,
  GitHub: SiGithub,
  Postman: SiPostman,
  'Backend Architecture': Blocks,
  Docker: SiDocker,
  DevOps: InfinityIcon,
  Go: SiGo,
  'AI Engineering': BrainCircuit,
  Stripe: SiStripe,
  'Stripe/SSLCommerz': CreditCard,
}

const colors: Record<string, string> = {
  C: '#5c6bc0', 'C++': '#00599c', JavaScript: '#d4a900', TypeScript: '#3178c6', SQL: '#4f46e5',
  HTML: '#e34f26', CSS: '#663399', 'Node.js': '#5fa04e', 'Express.js': '#111827', React: '#0891b2',
  'Next.js': '#111827', 'Prisma ORM': '#2d3748', Prisma: '#2d3748', Authentication: '#d97706',
  PostgreSQL: '#4169e1', Git: '#f05032', GitHub: '#181717', Postman: '#ff6c37',
  'Backend Architecture': '#0284c7', Docker: '#2496ed', DevOps: '#059669', Go: '#00add8',
  'AI Engineering': '#7c3aed', Stripe: '#635bff', 'Stripe/SSLCommerz': '#059669',
}

export default function TechIcon({ name }: { name: string }) {
  const Icon = icons[name]
  return Icon ? <Icon size={16} color={colors[name]} className="shrink-0" aria-hidden /> : null
}
