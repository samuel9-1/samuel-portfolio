import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { profile, stats } from '../data.js'
function Count({ to, suffix }) {
  const ref = useRef(null); const inView = useInView(ref, { once: true }); const reduced = useReducedMotion()
  const [n, setN] = useState(reduced ? to : 0)
  useEffect(() => {
    if (!inView || reduced) return
    let i = 0; const timer = setInterval(() => { i += 1; setN(i); if (i >= to) clearInterval(timer) }, 90)
    return () => clearInterval(timer)
  }, [inView, to, reduced])
  return <span ref={ref}>{n}{suffix}</span>
}
export default function About() {
  return <Section id="about" title="About Me"><div className="grid gap-10 md:grid-cols-2">
    <Reveal><p className="max-w-prose leading-7 text-slate-300">{profile.about}</p></Reveal>
    <dl className="grid grid-cols-2 gap-x-8">{stats.map((stat, i) => <Reveal key={stat.label} delay={i * .04}><div className="border-t border-slate-200 py-4"><dt className="text-sm text-slate-500">{stat.label}</dt><dd className="mt-1 text-lg font-semibold text-white">{stat.count ? <Count to={stat.count} suffix={stat.suffix} /> : stat.value}</dd></div></Reveal>)}</dl>
  </div></Section>
}
