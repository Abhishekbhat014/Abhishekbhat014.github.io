import React from 'react'
import portrait320 from './assets/portfolio/portrait-320.webp'
import portrait640 from './assets/portfolio/portrait-640.webp'
import rempassPreview from './assets/portfolio/rempass.webp'
import webdrawPreview from './assets/portfolio/webdraw.webp'
import './portfolio.css'

const profile = {
  email: 'abhishekbhat014@gmail.com',
  resume: 'https://drive.google.com/file/d/1T8LSajS9Ue1Gz7Pw8XIv8hyr1BpOtiyr/view?usp=sharing',
  github: 'https://github.com/Abhishekbhat014',
  linkedin: 'https://linkedin.com/in/abhishekbhat014',
  writing: '?view=writing',
}

const projects = [
  {
    id: 'rempass',
    kind: '01 / Android app',
    title: 'RemPass',
    description: 'An offline password manager I built in Flutter and published on Google Play. Its core workflows work without an internet connection.',
    tags: ['Flutter', 'Dart', 'Android'],
    image: rempassPreview,
    alt: 'RemPass home screen with the add password action and security tips',
    size: [140, 296],
    action: ['View on Google Play', 'https://play.google.com/store/apps/details?id=com.dev.abhishek.rempass'],
  },
  {
    id: 'regenboog',
    kind: '02 / Internship project',
    title: 'Regenboog sponsorship app',
    description: 'Built a Flutter app for Regenboog India Foundation that helps staff manage student sponsorships and fee receipts. The platform supports 150+ sponsorships.',
    tags: ['Flutter', 'Supabase', 'PostgreSQL'],
    details: 'I built mobile screens and data flows for student records, receipt uploads, sponsorship tracking, and reporting. The work brought routine staff tasks onto mobile.',
  },
  {
    id: 'webdraw',
    kind: '03 / Web application',
    title: 'WEW / WebDraw',
    description: 'Built an infinite whiteboard in React and TypeScript. Users can import PDFs, lock pages in place, and annotate them alongside drawings.',
    tags: ['React', 'TypeScript', 'PDF.js'],
    image: webdrawPreview,
    alt: 'The WebDraw whiteboard, showing its canvas and drawing toolbar',
    size: [760, 428],
    action: ['View source on GitHub', 'https://github.com/Abhishekbhat014/WEW'],
  },
]

const experience = [
  {
    date: 'Nov 2026–Present',
    role: 'Software Developer (Full Stack)',
    company: 'Aashadhi Ventures',
    link: 'https://aashadhi.com/',
    detail: 'Build mobile applications with Flutter and Framework7, working across the frontend and backend. Turn product ideas from company leadership into requirements and working app features.',
  },
  {
    date: 'Jan 2026–Jun 2026',
    role: 'Software Development Intern',
    company: 'Verein Arunachala Rising Sun',
    detail: 'Developed the Flutter sponsorship app for Regenboog India Foundation and integrated data and document workflows with Supabase.',
  },
]

const skills = [
  ['Mobile', 'Flutter, Dart, Framework7, Capacitor'],
  ['Web', 'React, Next.js, TypeScript, JavaScript'],
  ['Backend & data', 'Supabase, Firebase, PostgreSQL, REST APIs'],
]

const projectEmail = `mailto:${profile.email}?subject=${encodeURIComponent('Freelance project enquiry')}&body=${encodeURIComponent('Hi Abhishek,\n\nI’m looking for help with:\n\nTarget timeline:\n\nBudget range (optional):\n')}`

function Arrow({ down = false }) {
  return (
    <svg aria-hidden="true" focusable="false" width="14" height="14" viewBox="0 0 16 16"
      fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d={down ? 'M8 3v10m-4-4 4 4 4-4' : 'M4 12 12 4M6 4h6v6'} />
    </svg>
  )
}

function ProjectCard({ project }) {
  return (
    <article className="project" id={project.id}>
      <div className={`project-art art-${project.id}`}>
        {project.image ? (
          <img
            src={project.image}
            width={project.size[0]}
            height={project.size[1]}
            alt={project.alt}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className="workflow" role="img" aria-label="Workflow: student records, fee receipts, sponsorship reports">
            <span aria-hidden="true">Student records</span><b aria-hidden="true">↓</b>
            <span aria-hidden="true">Fee receipts</span><b aria-hidden="true">↓</b>
            <span aria-hidden="true">Sponsorship reports</span>
          </div>
        )}
      </div>
      <div className="project-copy">
        <p className="eyebrow">{project.kind}</p>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <ul className="tags" aria-label="Technologies">
          {project.tags.map(tag => <li key={tag}>{tag}</li>)}
        </ul>
        {project.action ? (
          <a className="text-link" href={project.action[1]}>{project.action[0]} <Arrow /></a>
        ) : (
          <details><summary>What I built</summary><p>{project.details}</p></details>
        )}
      </div>
    </article>
  )
}

export default function RecruiterPortfolio() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="shell header-inner">
          <a className="brand" href="#top" aria-label="Abhishek Bhat, home"><span aria-hidden="true">AB</span> Abhishek Bhat</a>
          <nav aria-label="Main navigation">
            <a href="#works">Work</a>
            <a href="#experience">Experience</a>
            <a href="#get-in-touch">Contact</a>
          </nav>
        </div>
      </header>

      <main id="main" className="shell">
        <section className="hero" id="top" aria-labelledby="intro-title">
          <div className="hero-copy">
            <p className="eyebrow intro-label"><span aria-hidden="true"></span> Full Stack Software Developer</p>
            <h1 id="intro-title">I build <em>Flutter apps</em> and React websites.</h1>
            <p className="hero-lead">I’m Abhishek Bhat, a developer at Aashadhi Ventures. I’ve published an Android app and built mobile tools for a student sponsorship programme.</p>
            <div className="actions">
              <a className="button primary" href="#works">View projects <Arrow down /></a>
              <a className="button secondary" href={profile.resume}>View résumé <Arrow /></a>
            </div>
          </div>
          <figure className="portrait">
            <img src={portrait320} srcSet={`${portrait320} 320w, ${portrait640} 640w`}
              sizes="(max-width: 640px) 92px, (max-width: 900px) 240px, 284px"
              width="320" height="362" alt="Abhishek Bhat" decoding="async" />
            <figcaption><span>Maharashtra, India</span><strong>Open to remote work</strong></figcaption>
          </figure>
        </section>

        <section className="section" id="works" aria-labelledby="work-title">
          <div className="section-heading">
            <p className="eyebrow">01 / Projects</p>
            <h2 id="work-title">Selected work</h2>
            <p>Three things I’ve built, from an Android release to a web drawing tool.</p>
          </div>
          <div className="projects">{projects.map(project => <ProjectCard key={project.id} project={project} />)}</div>
        </section>

        <section className="section experience" id="experience" aria-labelledby="exp-title">
          <div className="section-heading">
            <p className="eyebrow">02 / Work history</p>
            <h2 id="exp-title">Experience</h2>
          </div>
          <ol className="timeline">
            {experience.map(job => (
              <li key={job.company}>
                <p className="eyebrow">{job.date}</p>
                <div><h3>{job.role}</h3><p className="company">
                  {job.link ? <a href={job.link}>{job.company} <Arrow /></a> : job.company}
                </p><p>{job.detail}</p></div>
              </li>
            ))}
          </ol>
        </section>

        <section className="section skills" id="tech-stack" aria-labelledby="skills-title">
          <div className="section-heading">
            <p className="eyebrow">03 / Tools & education</p>
            <h2 id="skills-title">Skills</h2>
          </div>
          <dl>
            {skills.map(([label, tools]) => <div key={label}><dt>{label}</dt><dd>{tools}</dd></div>)}
            <div><dt>Education</dt><dd>B.Sc. Information Technology, University of Mumbai · 2026</dd></div>
          </dl>
        </section>

        <section className="contact section" id="get-in-touch" aria-labelledby="contact-title">
          <div>
            <p className="eyebrow">04 / Contact</p>
            <h2 id="contact-title">Let’s talk.</h2>
            <p>For remote roles, email me directly. For freelance work, send a short note about what you want to build.</p>
          </div>
          <div className="actions">
            <a className="button primary" href={`mailto:${profile.email}`}>Email me <Arrow /></a>
            <a className="button secondary" href={projectEmail}>Discuss a project <Arrow /></a>
          </div>
        </section>
      </main>

      <footer className="shell footer">
        <p>Abhishek Bhat</p>
        <div id="blogs">
          <a href={profile.github}>GitHub <Arrow /></a>
          <a href={profile.linkedin}>LinkedIn <Arrow /></a>
          <a href={profile.writing}>Writing <Arrow /></a>
        </div>
      </footer>
    </>
  )
}
