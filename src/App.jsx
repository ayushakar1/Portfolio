import { useEffect, useState } from 'react'
import './App.css'
import { profile, stats, about, experience, projects, leadership, education, languages } from './data.js'
import Cluster from './graphics/Cluster.jsx'
import SamplingDemo from './graphics/SamplingDemo.jsx'
import AssistantDemo from './graphics/AssistantDemo.jsx'
import GazeDemo from './graphics/GazeDemo.jsx'
import StereoDemo from './graphics/StereoDemo.jsx'
import SkillMap from './graphics/SkillMap.jsx'

const sections = ['about', 'experience', 'projects', 'skills', 'leadership', 'contact']
const demoFor = { estimator: SamplingDemo, assistant: AssistantDemo, gaze: GazeDemo, stereo: StereoDemo }
const external = { target: '_blank', rel: 'noreferrer' }

function Section({ id, title, children }) {
  return (
    <section id={id} className={`section section--${id}`}>
      <div className="container">
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  )
}

function useCurrentSection() {
  const [current, setCurrent] = useState('')
  useEffect(() => {
    const watch = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) setCurrent(e.target.id)
        else setCurrent((c) => (c === e.target.id ? '' : c))
      }
    }, { rootMargin: '-45% 0px -54% 0px' })
    sections.forEach((s) => watch.observe(document.getElementById(s)))
    return () => watch.disconnect()
  }, [])
  return current
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const current = useCurrentSection()
  const close = () => setMenuOpen(false)

  return (
    <header className="nav" onKeyDown={(e) => { if (e.key === 'Escape') close() }}>
      <div className="container nav__inner">
        <a href="#top" className="nav__logo" onClick={close}>{profile.name}</a>
        <nav id="menu" className={`nav__links ${menuOpen ? 'is-open' : ''}`}>
          {sections.map((s) => (
            <a key={s} href={`#${s}`} aria-current={current === s ? 'true' : undefined} onClick={close}>
              {s[0].toUpperCase() + s.slice(1)}
            </a>
          ))}
          <a className="nav__cv" href={profile.cv} {...external} onClick={close}>CV</a>
        </nav>
        <button className="nav__toggle" type="button" aria-controls="menu" aria-expanded={menuOpen} onClick={() => setMenuOpen((o) => !o)}>
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </div>
    </header>
  )
}

export default function App() {
  return (
    <>
      <Header />

      <main id="top">
        <section className="hero">
          <div className="container hero__grid">
            <div>
              <h1>{profile.name}</h1>
              <p className="hero__role">{profile.role}</p>
              <p className="hero__tagline">{profile.tagline}</p>
              <div className="actions">
                <a className="btn" href={`mailto:${profile.email}`}>Get in touch</a>
                <a className="btn btn--line" href={profile.linkedin} {...external}>LinkedIn</a>
                <a className="btn btn--line" href={profile.github} {...external}>GitHub</a>
              </div>
              <p className="hero__open">{profile.openTo}</p>
            </div>
            <Cluster />
          </div>
        </section>

        <Section id="about" title="Engineer by training, problem-solver by habit">
          <div className="about">
            <div className="about__text">{about.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}</div>
            <dl className="stats">
              {stats.map(([n, l]) => <div key={l}><dt>{l}</dt><dd>{n}</dd></div>)}
            </dl>
          </div>
        </Section>

        <Section id="experience" title="Where I have worked">
          <ol className="jobs">
            {experience.map((job) => (
              <li className="job" id={job.id} key={job.id}>
                <div className="job__when">
                  <p>{job.period}</p>
                  <p className="muted">{job.org}<br />{job.place}</p>
                </div>
                <div>
                  <h3>{job.role}</h3>
                  {job.note && <p className="muted">{job.note}</p>}
                  <ul>{job.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="projects" title="Selected projects">
          <div className="projects">
            {projects.map((p) => {
              const Demo = demoFor[p.id]
              return (
                <article className="project" id={p.id} key={p.id}>
                  <div className="project__text">
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                    <p className="project__result">{p.result}</p>
                    <p className="muted">{p.tags.join(', ')}</p>
                  </div>
                  <Demo />
                </article>
              )
            })}
          </div>
        </Section>

        <Section id="skills" title="What I work with">
          <SkillMap />
        </Section>

        <Section id="leadership" title="Building communities">
          <ul className="rows">
            {leadership.map(([title, meta, text]) => (
              <li key={title}>
                <div><h3>{title}</h3><p className="muted">{meta}</p></div>
                <p>{text}</p>
              </li>
            ))}
          </ul>
          <h2 className="rows__next">Education</h2>
          <ul className="rows">
            {education.map(([degree, school, meta]) => (
              <li key={degree}>
                <h3>{degree}</h3>
                <div><p>{school}</p><p className="muted">{meta}</p></div>
              </li>
            ))}
            <li><h3>Languages</h3><p>{languages}</p></li>
          </ul>
        </Section>

        <section id="contact" className="contact">
          <div className="container">
            <h2>Let’s work together</h2>
            <p>I am based in {profile.location} and open to working student roles and internships. The quickest way to reach me is by email.</p>
            <a className="contact__mail" href={`mailto:${profile.email}`}>{profile.email}</a>
            <div className="actions">
              <a className="btn btn--line" href={profile.linkedin} {...external}>LinkedIn</a>
              <a className="btn btn--line" href={profile.github} {...external}>GitHub</a>
              <a className="btn btn--line" href={profile.cv} {...external}>CV</a>
            </div>
          </div>
          <footer className="footer"><div className="container">© {new Date().getFullYear()} {profile.name}</div></footer>
        </section>
      </main>
    </>
  )
}
