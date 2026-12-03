import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { navLinks, profile } from '../data/portfolio'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-10 border-b border-line bg-card/95 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8" aria-label="Main">
        <a href="#home" className="font-bold tracking-tight">{profile.name}</a>
        <ul className="hidden gap-7 text-sm font-medium text-muted md:flex">
          {navLinks.map((link) => (
            <li key={link.id}><a href={`#${link.id}`} className="hover:text-accent">{link.label}</a></li>
          ))}
        </ul>
        <button type="button" className="p-2 md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
      {open && (
        <ul className="border-t border-line px-5 py-2 md:hidden">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a href={`#${link.id}`} onClick={() => setOpen(false)} className="block py-3 font-medium">{link.label}</a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
