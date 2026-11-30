import { ArrowDown, ArrowUpRight, Download } from 'lucide-react'
import Socials from './Socials.jsx'
import { profile } from '../data.js'

export default function Hero() {
  return (
    <section id="home" className="hero-shell">
      <div className="hero mx-auto w-full max-w-6xl px-6 md:px-8">
        <p className="eyebrow"><span className="eyebrow-dot" />Portfolio <span className="eyebrow-slash">/</span> Vijayawada, India</p>
        <div className="hero-copy">
          <p className="hero-greeting">Hi, I’m Samuel.</p>
          <h1>I build useful things<br className="hidden sm:block" /> with technology<span className="accent-period">.</span></h1>
          <p className="hero-description">B.Tech Computer Science Engineering student interested in software development, data analytics and artificial intelligence.</p>
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">Explore my work <ArrowDown size={16} /></a>
            <a href={profile.resume} download className="btn btn-ghost"><Download size={16} /> Download resume</a>
          </div>
          <div className="hero-bottom"><Socials /><a href="#about" className="scroll-note">A little more about me <ArrowUpRight size={14} /></a></div>
        </div>
        <div className="hero-index" aria-hidden="true"><span>01</span><span className="hero-index-line" /><span>08</span></div>
      </div>
    </section>
  )
}
