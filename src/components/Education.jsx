import Section from './Section.jsx'
import Timeline from './Timeline.jsx'
import { education } from '../data.js'
export default function Education() { return <Section id="education" title="Education"><p className="mb-4 text-sm text-slate-500">Relevant coursework</p><Timeline items={education} chips /></Section> }
