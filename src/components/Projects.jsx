import { useState } from 'react'
import { Github, ExternalLink, ShieldCheck, Leaf, ChartNoAxesColumnIncreasing, BusFront } from 'lucide-react'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import Link from './Link.jsx'
import { projects } from '../data.js'

const artwork = {
  shield: { Icon: ShieldCheck, note: 'LINK SAFETY / THREAT AWARENESS' },
  chart: { Icon: ChartNoAxesColumnIncreasing, note: 'RESEARCH / PUBLICATIONS' },
  transit: { Icon: BusFront, note: 'TRANSIT / DEMAND' },
  leaf: { Icon: Leaf, note: 'PRODUCTS / SUSTAINABILITY' },
}

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const filters = ['All', ...new Set(projects.map((project) => project.kind))]
  const visible = filter === 'All' ? projects : projects.filter((project) => project.kind === filter)
  return <Section id="projects" title="Selected work">
    <div className="project-toolbar">
      <p>A few things I’ve been working on.</p>
      <div className="project-filters" aria-label="Filter projects">
        {filters.map((item) => <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}
      </div>
    </div>
    <div className="project-list">
      {visible.map((project, i) => {
        const { Icon, note } = artwork[project.glyph]
        return <Reveal key={project.title} delay={i * .04}>
          <article className="project-row">
            <div className={'project-art project-art-' + project.glyph} aria-hidden="true">
              <span className="project-art-index">0{projects.indexOf(project) + 1}</span><Icon size={42} strokeWidth={1.2} /><span className="project-art-note">{note}</span>
            </div>
            <div className="project-copy">
              <p className="project-kind">{project.kind}</p>
              <h3>{project.title}</h3>
              <p className="project-description">{project.desc}</p>
              <ul className="project-tags">{project.tech.map((tech) => <li key={tech}>{tech}</li>)}</ul>
            </div>
            <div className="project-links">{project.github && <Link href={project.github} className="project-link"><Github size={16} /> Source <ExternalLink size={13} /></Link>}{project.demo && <Link href={project.demo} className="project-link"><ExternalLink size={16} /> Live demo <ExternalLink size={13} /></Link>}</div>
          </article>
        </Reveal>
      })}
    </div>
  </Section>
}
