import { Mail, Phone } from 'lucide-react'
import { FaLinkedin } from 'react-icons/fa6'
import { SiGithub } from 'react-icons/si'
import { profile } from '../data/portfolio'

const links = [
  { label: 'GitHub', href: profile.github, Icon: SiGithub },
  { label: 'LinkedIn', href: profile.linkedin, Icon: FaLinkedin },
  { label: 'Email', href: `mailto:${profile.email}`, Icon: Mail },
  { label: 'Phone', href: profile.phoneHref, Icon: Phone },
]

export default function SocialLinks() {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2">
      {links.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            {...(href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-accent"
          >
            <Icon size={17} aria-hidden />{label}
          </a>
        </li>
      ))}
    </ul>
  )
}
