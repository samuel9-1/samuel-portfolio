import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { nav, profile } from '../data.js'
const idOf = (n) => n.toLowerCase()
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true })
    const io = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    nav.forEach((name) => { const el = document.getElementById(idOf(name)); if (el) io.observe(el) })
    return () => { window.removeEventListener('scroll', onScroll); io.disconnect() }
  }, [])
  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-colors ${scrolled || open ? 'border-slate-200 bg-paper' : 'border-transparent bg-paper/90'}`}>
      <nav aria-label="Primary" className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-8">
        <a href="#home" className="font-semibold tracking-tight text-white">{profile.name}</a>
        <ul className="hidden gap-1 lg:flex">
          {nav.map((name) => <li key={name}><a href={`#${idOf(name)}`} aria-current={active === idOf(name) ? 'location' : undefined} className={`rounded-md px-3 py-2 text-sm transition-colors ${active === idOf(name) ? 'bg-slate-100 text-white' : 'text-slate-500 hover:text-white'}`}>{name}</a></li>)}
        </ul>
        <button className="rounded-md p-2 text-white lg:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={20} /> : <Menu size={20} />}</button>
      </nav>
      {open && <ul className="grid gap-1 border-t border-slate-200 bg-paper px-6 pb-4 pt-2 lg:hidden">{nav.map((name) => <li key={name}><a href={`#${idOf(name)}`} onClick={() => setOpen(false)} className={`block rounded-md px-3 py-2.5 ${active === idOf(name) ? 'bg-slate-100 text-white' : 'text-slate-500'}`}>{name}</a></li>)}</ul>}
    </header>
  )
}
