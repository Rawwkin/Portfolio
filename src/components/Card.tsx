import type { ReactNode } from 'react'

export default function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-line/70 bg-card p-6 shadow-sm ${className}`}>{children}</div>
}
