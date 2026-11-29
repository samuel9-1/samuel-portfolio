import Socials from './Socials.jsx'
import { profile } from '../data.js'
export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 text-center md:flex-row md:text-left">
        <div><p className="font-bold text-white">{profile.name}</p><p className="text-sm text-slate-500">{profile.tagline}</p></div>
        <Socials />
        <p className="text-xs text-slate-500">© 2026 {profile.name}. All rights reserved.</p>
      </div>
    </footer>
  )
}
