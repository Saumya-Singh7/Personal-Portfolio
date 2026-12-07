import { useState, type FormEvent } from 'react'
import { motion, type Variants } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X } from 'lucide-react'
import { profile, projects } from './config'

const reveal: Variants = { hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0, transition: { duration: .55, ease: [.22, 1, .36, 1] } } }
const skillGroups = [
  ['Frontend', 'HTML · CSS · JavaScript · TypeScript · React · Tailwind CSS'],
  ['Backend', 'Node.js · Express.js · REST APIs'],
  ['Data', 'MongoDB · MySQL · SQL'],
  ['Programming', 'Java · Python'],
  ['Tools', 'Git · GitHub · VS Code · Docker (learning)'],
]
const journey = [
  ['01', 'Build', 'Full stack projects that connect thoughtful interfaces to useful functionality.'],
  ['02', 'Practice', 'Java, data structures and algorithms, with a steady problem-solving habit.'],
  ['03', 'Explore', 'Backend engineering, database design and practical AI integration.'],
]

function Header() {
  const [open, setOpen] = useState(false)
  const links = [['Work', '#work'], ['About', '#about'], ['Skills', '#skills'], ['Journey', '#journey'], ['Contact', '#contact']]
  return <header className="site-header"><a className="brand" href="#home" aria-label="Saumya Singh home"><span className="brand-mark">SS</span><span className="brand-name">SAUMYA SINGH<br /><small>DEVELOPER IN PROGRESS</small></span></a>
    <nav className={open ? 'main-nav menu-open' : 'main-nav'} aria-label="Main navigation">{links.map(([label, href], i) => <a href={href} key={label} onClick={() => setOpen(false)}><span>0{i + 1}</span>{label}</a>)}</nav>
    <a className="header-cta" href="#contact">LET’S TALK <ArrowUpRight size={14} /></a>
    <button className="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
  </header>
}

function Portrait() {
  return <div className="portrait-frame">
    {profile.portrait ? <img src={profile.portrait} alt="Saumya Singh" /> : <div className="portrait-placeholder"><span>PORTRAIT<br />/ TO COME</span><b>SS</b><i>SAUMYA SINGH · INDIA</i></div>}
    <span className="portrait-index">FIG. 01 &nbsp; / &nbsp; THE BUILDER</span>
  </div>
}

function ProjectArtwork({ kind, name }: { kind: string; name: string }) {
  if (kind === 'journal') return <div className="artwork artwork-journal" role="img" aria-label={`${name} visual preview`}><div className="journal-paper"><span className="art-kicker">A SPACE TO CHECK IN</span><span className="journal-date">MONDAY / OCTOBER 14</span><h3>Some days start<br />with a quiet thought.</h3><div className="journal-rule" /><p>Today I want to make time for the things that move me forward. One small step at a time.</p><span className="journal-signoff">A note to self <i>↗</i></span></div><div className="journal-index">MJ<br /><span>02</span></div></div>
  if (kind === 'dashboard') return <div className="artwork artwork-students" role="img" aria-label={`${name} visual preview`}><div className="student-screen"><div className="student-top"><b>people<span>.</span></b><span>STUDENT DIRECTORY</span><span className="user-initial">SS</span></div><div className="student-content"><span className="art-kicker">ACADEMIC RECORDS</span><h3>Student records<span className="count-mark"> / —</span></h3><div className="student-toolbar"><span>Search records</span><b>+ Add student</b></div><div className="student-table"><div className="student-row table-head"><span>STUDENT</span><span>COURSE</span><span>YEAR</span><span>STATUS</span></div>{['01','02','03','04'].map((record, i) => <div className="student-row" key={record}><span className="student-name"><i>{record}</i>Student record</span><span>{i % 2 ? '—' : 'Computer Science'}</span><span>—</span><span><b className="status-mark" />Active</span></div>)}</div><span className="screen-footer">STUDENT MANAGEMENT SYSTEM</span></div></div></div>
  return <div className="artwork artwork-campus" role="img" aria-label={`${name} visual preview`}><div className="campus-note"><span className="art-kicker">CAMPUSFLOW / PORTAL</span><span className="campus-season">STUDENT<br />SERVICES</span><h3>Campus,<br /><em>in rhythm.</em></h3><p>One place for the everyday things that keep student life moving.</p><span className="campus-note-bottom">CAMPUSFLOW <i>↗</i></span></div><div className="campus-screen"><div className="campus-screen-head"><b>campus<span>flow.</span></b><span>STUDENT PORTAL</span><i>SS</i></div><div className="campus-welcome"><span>YOUR CAMPUS, TODAY</span><h4>Good morning,<br />Saumya.</h4></div><div className="campus-links"><span>01 <b>My classes</b><i>↗</i></span><span>02 <b>Notices</b><i>↗</i></span><span>03 <b>Fee & records</b><i>↗</i></span></div><div className="campus-screen-foot">YOUR CAMPUS, IN ONE PLACE</div></div></div>
}

function App() {
  const [menuStatus, setMenuStatus] = useState<'idle' | 'error' | 'success'>('idle')
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.reportValidity()) { setMenuStatus('error'); return }
    if (!profile.email) { setMenuStatus('error'); return }
    const data = new FormData(form)
    const subject = encodeURIComponent(`Portfolio message from ${data.get('name')}`)
    const body = encodeURIComponent(`${data.get('message')}\n\nReply to: ${data.get('email')}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setMenuStatus('success')
  }
  return <><Header /><main>
    <section className="hero" id="home"><div className="hero-meta"><span>COMPUTER SCIENCE &nbsp; / &nbsp; AKGEC</span><span>GHAZIABAD, INDIA &nbsp; · &nbsp; <i /> OPEN TO INTERNSHIPS</span></div>
      <div className="hero-grid"><div className="hero-copy"><span className="hero-index">01 &nbsp;—&nbsp; THE PERSON BEHIND THE CODE</span><motion.h1 initial="hidden" animate="visible" variants={reveal}>SAUMYA<br /><em>SINGH.</em></motion.h1><p className="hero-intro">I build digital products,<br />learn out loud, and solve problems<br />one thoughtful line at a time.</p><div className="hero-actions"><a href="#work" className="action-primary">EXPLORE MY WORK <ArrowRight size={15} /></a><a href="#contact" className="action-text">START A CONVERSATION <ArrowUpRight size={15} /></a></div></div><Portrait /></div>
      <div className="hero-bottom"><span>FULL STACK DEVELOPER &nbsp; / &nbsp; JAVA DSA &nbsp; / &nbsp; AI ENTHUSIAST</span><a href="#work">SCROLL TO DISCOVER <ArrowDown size={14} /></a><span>BUILDING & LEARNING, EVERY DAY</span></div>
    </section>

    <div className="ticker" aria-label="Build with perspective, learn through practice"><div className="ticker-track">{Array.from({ length: 4 }, (_, i) => <span key={i}>BUILD WITH PURPOSE <i>✳</i> LEARN THROUGH PRACTICE <i>✳</i> MAKE IT USEFUL <i>✳</i>&nbsp;</span>)}</div></div>

    <section className="proof-strip"><div><span>01 / EDUCATION</span><strong>B.Tech CSE</strong><small>AKGEC · Third year</small></div><div><span>02 / PRACTICE</span><strong>Java + DSA</strong><small>Problem solving, consistently</small></div><div><span>03 / MAKING</span><strong>{projects.length.toString().padStart(2, '0')} projects</strong><small>Ideas made tangible</small></div></section>

    <section className="about-section page-section" id="about"><div className="section-topline"><span>01 / ABOUT</span><span>A HUMAN PERSPECTIVE ON TECHNOLOGY</span></div><div className="about-grid"><h2>Technology is<br />the starting point.<br /><em>People are the point.</em></h2><div className="about-copy"><span className="section-mini">A CONNECTED PERSPECTIVE</span><p className="about-lead">I’m a Computer Science engineering student who likes understanding how products work—from the interface someone sees to the systems underneath.</p><p>I’m focused on full stack development, Java and data structures, backend engineering, and exploring useful AI integrations. My best learning happens when I turn a question into something real.</p><a className="inline-link" href="#journey">HOW I’M GROWING <ArrowUpRight size={14} /></a></div></div><div className="about-foot"><span>ENGINEERING MIND.</span><span>BUILDER’S INSTINCT.</span><span>ALWAYS LEARNING.</span></div></section>

    <section className="work-section page-section" id="work"><div className="section-topline"><span>02 / SELECTED WORK</span><span>BUILT WHILE LEARNING</span></div><div className="work-heading"><h2>Ideas are a start.<br /><em>This is the work.</em></h2><p>From campus workflows to personal reflection: a few products shaped by real use cases and a desire to keep improving.</p></div><div className="project-list">{projects.map((project, i) => <motion.article className={`project-row project-${project.kind}`} key={project.name} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .15 }}><div className="project-art"><ProjectArtwork kind={project.kind} name={project.name} /><span className="art-caption">0{i + 1} &nbsp; / &nbsp; PRODUCT STUDY</span></div><div className="project-details"><span className="project-no">0{i + 1} &nbsp;—&nbsp; SELECTED PROJECT</span><h3>{project.name}<sup>0{i + 1}</sup></h3><p>{project.description}</p><div className="project-stack">{project.stack.map(tech => <span key={tech}>{tech}</span>)}</div><div className="project-actions">{project.github ? <a href={project.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} /></a> : <span>GitHub <small>LINK PENDING</small></span>}{project.liveDemo ? <a href={project.liveDemo} target="_blank" rel="noreferrer">Live project <ArrowUpRight size={14} /></a> : <span>Live project <small>LINK PENDING</small></span>}</div></div></motion.article>)}</div><span className="work-note">ADD VERIFIED PROJECT URLS IN <code>src/config.ts</code></span></section>

    <section className="skills-section page-section" id="skills"><div className="section-topline"><span>03 / CAPABILITIES</span><span>A TOOLKIT IN PROGRESS</span></div><div className="skills-grid"><h2>How I work.<br /><em>What I use.</em></h2><div className="skills-list">{skillGroups.map(([label, values], i) => <div className="skill-line" key={label}><span>0{i + 1} &nbsp; / &nbsp; {label}</span><p>{values}</p><ArrowUpRight size={14} /></div>)}<small>Docker is in the learning stage.</small></div></div></section>

    <section className="journey-section page-section" id="journey"><div className="section-topline"><span>04 / HOW I THINK & WORK</span><span>DEPTH MEETS CURIOSITY</span></div><div className="journey-heading"><h2>Build with perspective.<br /><em>Keep asking why.</em></h2><p>Choose a direction. Follow the learning.</p></div><div className="journey-cards">{journey.map(([number, title, body]) => <article key={number}><span>{number} / 03</span><h3>{title}<sup>↗</sup></h3><p>{body}</p></article>)}</div></section>

    <section className="contact-section page-section" id="contact"><div className="section-topline"><span>05 / THE NEXT CHAPTER</span><span>OPEN TO MEANINGFUL CONVERSATIONS</span></div><div className="contact-heading"><h2>Something good<br />starts with <em>hello.</em></h2><p>Have an interesting idea, a project, or an internship opportunity? I’d like to hear about it.</p></div><div className="contact-content"><div className="contact-links"><span>FIND ME AROUND THE WEB</span>{profile.email ? <a href={`mailto:${profile.email}`}><Mail size={15} />{profile.email}<ArrowUpRight size={13} /></a> : <span className="not-set">Email · add in config</span>}{profile.linkedin ? <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={15} />LinkedIn<ArrowUpRight size={13} /></a> : <span className="not-set">LinkedIn · add in config</span>}{profile.github ? <a href={profile.github} target="_blank" rel="noreferrer"><Github size={15} />GitHub<ArrowUpRight size={13} /></a> : <span className="not-set">GitHub · add in config</span>}</div><form className="contact-form" onSubmit={handleSubmit} noValidate><div className="form-pair"><label>Name<input name="name" placeholder="Your name" minLength={2} required onChange={() => setMenuStatus('idle')} /></label><label>Email<input type="email" name="email" placeholder="you@example.com" required onChange={() => setMenuStatus('idle')} /></label></div><label>Message<textarea name="message" placeholder="What are you thinking about?" rows={3} minLength={10} required onChange={() => setMenuStatus('idle')} /></label><div className="submit-row"><button type="submit">PREPARE EMAIL <ArrowUpRight size={14} /></button><span className={menuStatus}>{menuStatus === 'success' ? 'Your email app should open with the message.' : menuStatus === 'error' ? 'Add an email address to config.ts to enable this.' : profile.email ? 'Opens your email app; this site does not send messages.' : 'Email delivery is not configured yet.'}</span></div></form></div></section>
  </main><footer className="site-footer"><a href="#home">SS<span>.</span></a><span>SAUMYA SINGH · ENGINEER IN PROGRESS</span><a href="#home">BACK TO TOP ↑</a></footer></>
}

export default App
