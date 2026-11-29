import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { skills } from '../data.js'
export default function Skills() {
  return <Section id="skills" title="Skills"><div className="grid gap-x-10 md:grid-cols-2">{Object.entries(skills).map(([category, list], i) => <Reveal key={category} delay={i * .04}><div className="border-t border-slate-200 py-5"><h3 className="mb-3 text-sm font-semibold text-white">{category}</h3><ul className="flex flex-wrap gap-x-3 gap-y-2">{list.map((skill) => <li key={skill} className="text-sm text-slate-500">{skill}</li>)}</ul></div></Reveal>)}</div></Section>
}
