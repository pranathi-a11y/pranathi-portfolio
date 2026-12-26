import { Cord, Effects, ripple, shatter } from './Effects'
import { useEffect, useRef, useState } from 'react'
import { contact, projects, skills, beyond } from './content'
import Visual from './Visual'

const nav = [['about', 'About'], ['projects', 'Projects'], ['experience', 'Experience'], ['beyond', 'Beyond Code'], ['skills', 'Skills'], ['contact', 'Contact']]

export default function App() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const [prog, setProg] = useState(0)
  const [more, setMore] = useState<string | null>(null)
  const [sk, setSk] = useState<Record<string, string>>({})
  const [egg, setEgg] = useState(false)
  const [page,setPage] = useState(0)
  const turn = (next:number) => {
    if(next===page)return
    const old=document.querySelector<HTMLElement>('.journal article:not([hidden])')
    if(old && !matchMedia('(prefers-reduced-motion: reduce)').matches){
      const sheet=old.cloneNode(true) as HTMLElement
      sheet.removeAttribute('id')
      sheet.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'))
      sheet.setAttribute('inert','')
      sheet.classList.add('turning')
      old.parentElement!.append(sheet)
      const left=next>page
      sheet.style.transformOrigin=left?'left center':'right center'
      sheet.animate([
        {transform:'none',clipPath:'inset(0)',opacity:1},
        {transform:'perspective(1400px) rotateY('+(left?-30:30)+'deg)',clipPath:left?'inset(0 24% 0 0)':'inset(0 0 0 24%)',opacity:1,offset:.48},
        {transform:'perspective(1400px) rotateY('+(left?-86:86)+'deg)',opacity:0}
      ],{duration:490,easing:'ease-in-out'}).onfinish=()=>sheet.remove()
    }
    setPage(next)
    if(location.hash.startsWith('#proj-'))history.replaceState(null,'','#projects')
    if(old && old.getBoundingClientRect().top<55)document.getElementById('journal')?.scrollIntoView()
  }
  useEffect(()=>{
    const follow=()=>{
      const i=projects.findIndex(p=>location.hash==='#proj-'+p.id)
      if(i<0)return
      setPage(i)
      requestAnimationFrame(()=>document.getElementById('journal')?.scrollIntoView())
    }
    follow()
    window.addEventListener('hashchange',follow)
    return ()=>window.removeEventListener('hashchange',follow)
  },[])
  const seq = useRef(0)
  useEffect(() => {
    const code = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a']
    const kd = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setEgg(false)
      seq.current = e.key.toLowerCase() === code[seq.current].toLowerCase() ? seq.current + 1 : (e.key === 'ArrowUp' ? 1 : 0)
      if (seq.current === code.length) { setEgg(true); seq.current = 0 }
    }
    addEventListener('keydown', kd); console.log('Reading the console? Hiring managers do this too. pranathi.c.16@gmail.com')
    return () => removeEventListener('keydown', kd)
  }, [])
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setActive(e.target.id) }), { rootMargin: '-45% 0px -50% 0px' })
    document.querySelectorAll('main section[id]').forEach(s => io.observe(s))
    const rv = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rv.unobserve(e.target) } }), { threshold: 0.12 })
    document.querySelectorAll('.rv').forEach(el => rv.observe(el))
    const sc = () => setProg(window.scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight))
    addEventListener('scroll', sc, { passive: true }); sc()
    return () => { io.disconnect(); rv.disconnect(); removeEventListener('scroll', sc) }
  }, [])
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <div className="prog" aria-hidden="true" style={{ transform: `scaleX(${prog})` }} />
      <header className="nav"><div className="wrap navin">
        <a href="#top" className="mono" aria-label="Pranathi C. home">P<span>.</span>C</a>
        <button className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
        <nav id="menu" aria-label="Primary" className={open ? 'open' : ''}>{nav.map(([id, l]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined} onClick={() => setOpen(false)}>{l}</a>)}</nav>
      </div></header>
      <Cord/><Effects/><main id="main">
        <section id="top" className="hero c-blush"><div className="wrap herogrid">
          <div>
            <p className="label">Computer Science &amp; Engineering · Backend · AI applications</p>
            <h1>Making things work, one line at a time.</h1>
            <p className="lead">I'm Pranathi, a Computer Science and Engineering student working across backend development, REST APIs, and AI-powered applications.</p>
            <div className="btns"><a className="btn dark" href="#projects">View Projects</a><a className="btn" href="#contact">Get in Touch</a><a className="btn" href="/resume.pdf" download="Pranathi_C_Resume.pdf">Download Resume</a></div>
            <p className="small"><a className="external" href={contact.github} target="_blank" rel="noreferrer">GitHub</a> · <a className="external" href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></p>
          </div>
          <div className="photo"><div className="blob" aria-hidden="true" /><p className="hand ph">The human behind the commits.</p><img src="/portrait.webp" alt="Portrait of Pranathi" width="899" height="1599" /></div>
        </div></section>

        <section id="about" className="sec c-ivory"><div className="wrap two rv">
          <div><p className="label">About</p><h2>Hi, I'm Pranathi.</h2></div>
          <div>
            <p>I'm a Computer Science and Engineering student at AMC Engineering College in Bengaluru, partway through the 2023–2027 degree. Most of what I build is backend or AI-related: the part of an app you never see, until it breaks.</p>
            <p>So far that has meant a career-guidance app, a honeypot that studies attackers, and a tool for analysing dental X-rays. From July to September 2026 I was a Backend Developer Intern at Crawl Crop India, working on a client's application.</p>
            <p className="hand">Origin story: no radioactive spider. Just a lot of compiler errors.</p>
            <dl className="edu"><dt>Education</dt><dd><strong>AMC Engineering College</strong><br />B.E. Computer Science &amp; Engineering · 2023–2027<br />CGPA 8.26/10 (as of 6th semester)</dd></dl>
          </div>
        </div></section>

        <section id="projects" className="sec"><div className="wrap">
          <p className="label">Selected work</p><h2>Projects</h2><p className="lead">Four projects, each with a different kind of bug.</p>
          <div id="journal">
          <div className="tabs">{projects.map((p,i)=><button key={p.id} aria-pressed={page===i} onClick={()=>turn(i)}>{p.title}</button>)}</div>
          <div className="journal">
          {projects.map((p, i) => (
            <article hidden={i!==page} key={p.id} id={`proj-${p.id}`} className={`proj t-${p.tone} ${i === 0 ? 'feat' : ''} ${i % 2 ? 'flip' : ''}`}>
              <div className={`pv pv-${p.id}`}><Visual id={p.id} /></div>
              <div className="pt">
                <p className="label">{p.n} · {p.label}</p>
                <h3>{p.title}</h3><p className="hand">{p.cap}</p>
                {p.summary.map(s => <p key={s}>{s}</p>)}
                <button className="more" aria-expanded={more === p.id} aria-controls={`d-${p.id}`} onClick={() => setMore(more === p.id ? null : p.id)}>{more === p.id ? 'Hide details −' : 'Technical details +'}</button>
                <div id={`d-${p.id}`} className={`det ${more === p.id ? 'show' : ''}`}><ul>{p.detail.map(d => <li key={d}>{d}</li>)}</ul></div>
                <p className="stack">{p.stack.join(' · ')}</p>
                <a className="link external" href={p.repo} target="_blank" rel="noreferrer">View on GitHub<span className="sr"> ({p.title})</span></a>
              </div>
              <button className="corner" aria-label={i===projects.length-1?'First project':'Next project'} onClick={()=>turn((i+1)%projects.length)}/>
            </article>))}
          </div></div>
        </div></section>

        <section id="experience" className="sec c-sage"><div className="wrap two rv">
          <div><p className="label">Experience</p><h2>Backend work on a client project.</h2></div>
          <div className="job"><p className="when">July 2026 – September 2026</p><h3>Backend Developer Intern</h3><p className="co">Crawl Crop India</p>
            <p>I worked on the backend of a client application built with the MERN stack. That meant implementing REST APIs, connecting the endpoints to the frontend, and testing and debugging features alongside the development team.</p>
            </div>
        </div></section>

        <section id="beyond" className="sec c-peach"><div className="wrap rv">
          <p className="label">Beyond Code</p><h2>Plot twist: I have hobbies.</h2><p className="lead">A small scrapbook of what happens when the laptop is closed.</p>
          <div className="scrap">{beyond.map((b, i) => (
            <div role="button" onClick={e=>shatter(e.currentTarget)} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();shatter(e.currentTarget)}}} key={b.t} tabIndex={0} className={`panel t-${b.tone} ${b.cls} k-${b.id}`}><span className="num">0{i + 1}</span><svg viewBox="0 0 24 24" width="52" height="52" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true"><path d={b.g} /></svg><h3>{b.t}</h3><p>{b.d}</p><p className="hand note">{b.note}</p></div>))}</div>
        </div></section>

        <section onClick={e=>{const r=(e.target as HTMLElement).getBoundingClientRect();ripple(e.currentTarget,e.detail?e.clientX:r.left+r.width/2,e.detail?e.clientY:r.top+r.height/2)}} id="skills" className="sec c-sage2"><div className="wrap rv">
          <p className="label">Skills</p><h2>Tools I work with.</h2>
          <p className="small">Tools with a dot connect to a project or role. Select one to see how.</p>
          <div className="skills">{skills.map(g => (
            <div key={g.group}><p className="hand">{g.label}</p><h3>{g.group}</h3>
              <div className="chips">{g.items.map(([n, note]) => note
                ? <button key={n} className="on" aria-pressed={sk[g.group] === n} onClick={() => setSk({ ...sk, [g.group]: sk[g.group] === n ? '' : n })}>{n}</button>
                : <span key={n} className="off">{n}</span>)}</div>
              {sk[g.group] && (() => { const it = g.items.find(x => x[0] === sk[g.group])!; return <p className="sknote" aria-live="polite">{it[1]} <a className="external" href={`#${it[2]}`}>See it</a></p> })()}</div>))}</div>
        </div></section>

        <section id="contact" className="sec c-blue"><div className="wrap center rv">
          <p className="label">Contact</p><h2>Get in touch.</h2>
          <p className="lead">For internships, backend or AI engineering roles, or a technical conversation, email is the quickest way to reach me.</p>
          <p className="big"><a href={contact.tel}>{contact.phone}</a><br /><a href={`mailto:${contact.email}`}>{contact.email}</a></p>
          <div className="btns c"><a className="btn dark" href={`mailto:${contact.email}`}>Email Me</a><a className="btn" href="/resume.pdf" download="Pranathi_C_Resume.pdf">Download Resume</a><a className="btn external" href={contact.github} target="_blank" rel="noreferrer">GitHub</a><a className="btn external" href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></div>
        </div></section>
      </main>
      <footer><div className="wrap foot"><span>© {new Date().getFullYear()} Pranathi C.</span><span>You made it to the footer. That's further than most tabs get.</span><span><a className="external" href={contact.github} target="_blank" rel="noreferrer">GitHub</a> · <a className="external" href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></span></div></footer>
      {egg && <div className="egg" role="status"><p>Cheat code accepted. No extra lives, but the resume is one click away.</p><a href="/resume.pdf" download="Pranathi_C_Resume.pdf">Download Resume</a><button onClick={() => setEgg(false)} aria-label="Dismiss">×</button></div>}
    </>
  )
}

