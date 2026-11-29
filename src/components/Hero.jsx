import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, Download } from 'lucide-react'
import Socials from './Socials.jsx'
import { profile, projects } from '../data.js'

export default function Hero() {
  const reduced = useReducedMotion()
  const featured = projects[1]
  const enter = (delay) => ({ initial: reduced ? false : { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.45, delay } })
  return (
    <section id="home" className="relative flex min-h-[min(900px,100svh)] items-center border-b border-slate-200">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-6 pb-16 pt-28 md:grid-cols-[1.08fr_.92fr] md:gap-16 md:px-8">
        <div>
          <motion.p {...enter(0)} className="mb-5 text-sm text-slate-500">Portfolio <span className="mx-2 text-slate-300">/</span> {profile.name}</motion.p>
          <motion.h1 {...enter(.06)} className="max-w-2xl text-4xl font-semibold leading-[1.08] tracking-[-.035em] text-white sm:text-5xl lg:text-6xl">I build useful software with data</motion.h1>
          <motion.p {...enter(.12)} className="mt-5 text-base font-medium text-accent sm:text-lg">{profile.role}</motion.p>
          <motion.p {...enter(.18)} className="mt-4 max-w-xl text-base leading-7 text-slate-400">{profile.intro}</motion.p>
          <motion.div {...enter(.24)} className="mt-7 flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-primary"><ArrowDown size={16} />Selected work</a>
            <a href={profile.resume} download className="btn btn-ghost"><Download size={16} />Resume</a>
          </motion.div>
          <motion.div {...enter(.3)} className="mt-7"><Socials /></motion.div>
          <motion.p {...enter(.36)} className="mt-7 flex items-center gap-2 text-sm text-slate-500"><span className="h-2 w-2 rounded-full bg-emerald-700" aria-hidden="true" />{profile.available}</motion.p>
        </div>
        <motion.div {...enter(.16)} className="project-feature" aria-label={`Featured project: ${featured.title}`}>
          <div className="flex items-center justify-between border-b border-slate-200 pb-4 text-sm text-slate-500"><span>Selected work</span><span className="font-mono text-xs">02 / 03</span></div>
          <svg viewBox="0 0 520 260" className="my-6 w-full" role="img" aria-label="A line illustration representing transit demand forecasting">
            <path d="M26 218H494M26 166H494M26 114H494M26 62H494" fill="none" stroke="#d9e0e5" strokeWidth="1" />
            <path d="M26 194 C82 188 105 148 151 158 S228 193 276 132 S350 120 389 91 S451 83 494 37" fill="none" stroke="#315f87" strokeWidth="4" strokeLinecap="round" />
            <circle cx="389" cy="91" r="5" fill="#315f87" />
          </svg>
          <p className="text-xs text-slate-500">Machine learning / Forecasting / Data visualization</p>
          <h2 className="mt-2 text-xl font-semibold tracking-tight text-white">{featured.title}</h2>
          <p className="mt-2 text-sm leading-6 text-slate-400">{featured.desc}</p>
        </motion.div>
      </div>
    </section>
  )
}
