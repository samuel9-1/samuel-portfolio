import { useState } from 'react'
import { Mail, Github, Linkedin } from 'lucide-react'
import Section from './Section.jsx'
import Link from './Link.jsx'
import { profile } from '../data.js'
const empty = { name: '', email: '', subject: '', message: '' }
export default function Contact() {
  const [v, setV] = useState(empty); const [err, setErr] = useState({}); const [sent, setSent] = useState(false)
  const validate = () => {
    const e = {}
    if (v.name.trim().length < 2) e.name = 'Enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = 'Enter a valid email address.'
    if (v.subject.trim().length < 3) e.subject = 'Add a short subject.'
    if (v.message.trim().length < 10) e.message = 'Write at least 10 characters.'
    return e
  }
  const submit = (ev) => {
    ev.preventDefault(); const e = validate(); setErr(e); setSent(false)
    if (Object.keys(e).length) return
    // No backend: opens the visitor's mail app. Swap for a form service (Formspree, etc.) later; never put secrets in frontend code.
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(v.subject)}&body=${encodeURIComponent(`${v.message}\n\n— ${v.name} (${v.email})`)}`
    setSent(true); setV(empty)
  }
  const field = (k, label, extra = {}) => (
    <div>
      <label htmlFor={k} className="mb-1.5 block text-sm text-slate-300">{label}</label>
      {k === 'message'
        ? <textarea id={k} rows={5} value={v[k]} onChange={(e) => setV({ ...v, [k]: e.target.value })} aria-invalid={!!err[k]} aria-describedby={`${k}-e`} className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-white placeholder-slate-600" />
        : <input id={k} value={v[k]} onChange={(e) => setV({ ...v, [k]: e.target.value })} aria-invalid={!!err[k]} aria-describedby={`${k}-e`} className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-white" {...extra} />}
      <p id={`${k}-e`} role="alert" className="mt-1 min-h-[1rem] text-xs text-red-400">{err[k]}</p>
    </div>
  )
  return (
    <Section id="contact" title="Contact">
      <div className="grid gap-10 md:grid-cols-[1fr_1.3fr]">
        <ul className="space-y-4 text-slate-300">
          <li><Link href={`mailto:${profile.email}`} className="flex items-center gap-3 hover:text-white"><Mail size={18} className="text-accent" />{profile.email}</Link></li>
          <li><Link href={profile.linkedin} className="flex items-center gap-3 hover:text-white"><Linkedin size={18} className="text-accent" />LinkedIn</Link></li>
          <li><Link href={profile.github} className="flex items-center gap-3 hover:text-white"><Github size={18} className="text-accent" />GitHub</Link></li>
        </ul>
        <form onSubmit={submit} noValidate className="glass p-6">
          <div className="grid gap-x-4 sm:grid-cols-2">{field('name', 'Name', { autoComplete: 'name' })}{field('email', 'Email', { type: 'email', autoComplete: 'email' })}</div>
          {field('subject', 'Subject')}{field('message', 'Message')}
          <button className="btn btn-primary" type="submit">Send Message</button>
          {sent && <p role="status" className="mt-3 text-sm text-emerald-400">Your email app should open with the message ready to send.</p>}
          {Object.keys(err).length > 0 && <p role="alert" className="mt-3 text-sm text-red-400">Fix the highlighted fields and try again.</p>}
        </form>
      </div>
    </Section>
  )
}
