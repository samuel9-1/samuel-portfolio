import { Github, Linkedin, Mail } from 'lucide-react'
import Link from './Link.jsx'
import { profile } from '../data.js'
export default function Socials() {
  const items = [[Github, 'GitHub', profile.github], [Linkedin, 'LinkedIn', profile.linkedin], [Mail, 'Email', `mailto:${profile.email}`]]
  return (
    <div className="flex gap-3">
      {items.map(([Icon, label, href]) => (
        <Link key={label} href={href} aria-label={label} className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-slate-300 transition hover:bg-white/10 hover:text-white"><Icon size={18} /></Link>
      ))}
    </div>
  )
}
