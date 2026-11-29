import { Download, FileText } from 'lucide-react'
import Reveal from './Reveal.jsx'
import { profile } from '../data.js'
export default function Resume() {
  return <section id="resume" className="mx-auto max-w-6xl px-6 py-12 md:px-8">
    <Reveal><div className="border-y border-slate-200 py-10 md:flex md:items-center md:justify-between md:gap-10 md:py-12">
      <div><p className="mb-2 text-sm text-slate-500">Next step</p><h2 className="text-2xl font-semibold tracking-tight text-white">Explore my experience</h2><p className="mt-2 max-w-xl text-slate-400">Review my projects, education, and skills in the full resume.</p></div>
      <div className="mt-6 flex flex-wrap gap-3 md:mt-0"><a href={profile.resume} download className="btn btn-primary"><Download size={16} />Download resume</a><a href={profile.resume} target="_blank" rel="noreferrer" className="btn btn-ghost"><FileText size={16} />View resume</a></div>
    </div></Reveal>
  </section>
}
