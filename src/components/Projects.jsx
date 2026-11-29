import { Github, ExternalLink } from 'lucide-react'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import Link from './Link.jsx'
import { projects } from '../data.js'
function Art({ glyph, title }) {
  const shapes = {
    leaf: <path d="M58 150 C60 72 123 42 202 42 C199 120 150 160 58 150 Z M60 150 L151 82" />,
    chart: <><path d="M42 148V42M42 148H218" /><path d="M52 130 L98 103 L142 112 L207 58" /></>,
    grid: <>{[0, 1, 2].flatMap((row) => [0, 1, 2].map((col) => <rect key={`${row}-${col}`} x={68 + col * 52} y={34 + row * 42} width="40" height="32" rx="2" />))}</>,
  }[glyph]
  return <div className="project-art"><svg viewBox="0 0 260 190" role="img" aria-label={`${title} illustration`}><g fill="none" stroke="#315f87" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">{shapes}</g></svg></div>
}
export default function Projects() {
  return <Section id="projects" title="Projects">
    <div className="divide-y divide-slate-200 border-y border-slate-200">
      {projects.map((project, i) => <Reveal key={project.title} delay={i * .04}>
        <article className="grid gap-5 py-7 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_minmax(180px,.7fr)] md:items-center md:gap-8">
          <Art glyph={project.glyph} title={project.title} />
          <div><p className="mb-2 font-mono text-xs text-slate-500">0{i + 1} / Project</p><h3 className="text-lg font-semibold text-white">{project.title}</h3><p className="mt-2 text-sm leading-6 text-slate-400">{project.desc}</p><ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-500">{project.tech.map((tech) => <li key={tech}>{tech}</li>)}</ul></div>
          <div className="flex flex-wrap gap-2 md:flex-col md:items-start"><Link href={project.github} className="btn btn-ghost !px-4 !py-2"><Github size={15} />GitHub</Link>{project.demo && <Link href={project.demo} className="btn btn-ghost !px-4 !py-2"><ExternalLink size={15} />Live demo</Link>}</div>
        </article>
      </Reveal>)}
    </div>
  </Section>
}
