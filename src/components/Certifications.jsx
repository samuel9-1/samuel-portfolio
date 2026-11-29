import { Award } from 'lucide-react'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import Link from './Link.jsx'
import { certifications } from '../data.js'
export default function Certifications() {
  return <Section id="certifications" title="Certifications & Achievements"><ul className="divide-y divide-slate-200 border-y border-slate-200">{certifications.filter((item) => !/\(add|add title|add event/i.test(item.title)).map((item, i) => <Reveal key={item.title} delay={i * .03}><li className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between"><div className="flex items-start gap-3"><Award className="mt-1 shrink-0 text-slate-500" size={17} aria-hidden="true" /><div><h3 className="font-medium text-white">{item.title}</h3><p className="mt-1 text-sm text-slate-500">{item.org || 'Issuer details to be added'}{item.year ? ` / ${item.year}` : ''}</p></div></div>{item.url && <Link href={item.url} className="text-sm text-accent hover:underline">View certificate</Link>}</li></Reveal>)}</ul></Section>
}
