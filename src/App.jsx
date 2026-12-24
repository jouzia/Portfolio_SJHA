import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Bot, Braces, Code2, Database,
  ExternalLink, FileCheck2, Github, Globe2, Layers3, Linkedin, Mail, Menu, MoveRight,
  Palette, Send, Sparkles, Terminal, X, Zap
} from "lucide-react";
import { about, certifications, peakThought, profile, projects as staticProjects, recognition, research, skillRows } from "./data";
import { supabase } from "./lib";
import ProfileWidgets from "./ProfileWidgets";

const ease = [0.16, 1, 0.3, 1];

function usePortfolioContent() {
  const [content, setContent] = useState({ projects: staticProjects, certifications });
  useEffect(() => {
    let alive = true;
    if (!supabase) return () => { alive = false; };
    Promise.all([
      supabase.from("projects").select("*").eq("published", true).order("created_at", { ascending: false }),
      supabase.from("certificates").select("*").eq("published", true).order("created_at", { ascending: false }),
    ]).then(([p, c]) => {
      if (!alive) return;
      const dbProjects = (p.data || []).map((x, i) => ({ id: String(x.id), title: x.title, category: x.category || "SELECTED WORK", description: x.description, tags: x.tags || [], github: x.github_url || "#", live: x.live_url || "#", image: x.image_url || "", num: String(i + 1).padStart(2, "0") }));
      const dbCerts = (c.data || []).map(x => ({ id: String(x.id), title: x.title, issuer: x.issuer, date: x.date || "", category: x.category || "Professional", url: x.pdf_url, image: x.image_url || "", description: x.description || "" }));
      setContent({ projects: dbProjects.length ? dbProjects : staticProjects, certifications: dbCerts.length ? dbCerts : certifications });
    }).catch(() => {});
    return () => { alive = false; };
  }, []);
  return content;
}

const skillIcon = (name) => {
  const n = name.toLowerCase();
  if (n.includes("python")) return Braces;
  if (n.includes("react") || n.includes("next") || n.includes("javascript") || n.includes("typescript")) return Code2;
  if (n.includes("sql") || n.includes("postgres") || n.includes("database") || n.includes("supabase")) return Database;
  if (n.includes("ai") || n.includes("llm") || n.includes("agent") || n.includes("gemini") || n.includes("prompt")) return Bot;
  if (n.includes("design") || n.includes("motion") || n.includes("creative")) return Palette;
  if (n.includes("git") || n.includes("github")) return Layers3;
  return Zap;
};

function useSmoothWheel() {
  useEffect(() => {
    const finePointer = window.matchMedia('(pointer:fine)').matches;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduceMotion) return;
    let target = window.scrollY; let current = target; let raf = 0; let last = performance.now(); let animating = false;
    const clamp = (v) => Math.max(0, Math.min(v, document.documentElement.scrollHeight - window.innerHeight));
    const tick = (now) => {
      const dt = Math.min((now - last) / 16.67, 2.5); last = now;
      const alpha = 1 - Math.pow(0.78, dt); current += (target - current) * alpha;
      if (Math.abs(target - current) < 0.08) { current = target; animating = false; window.scrollTo(0, current); raf = 0; return; }
      window.scrollTo(0, current); raf = requestAnimationFrame(tick);
    };
    const wake = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
    const onWheel = (event) => {
      if (event.ctrlKey || event.metaKey || event.target.closest('.project-modal, .cert-modal, input, textarea, button')) return;
      if (event.deltaMode === 1) event.deltaY *= 16; if (event.deltaMode === 2) event.deltaY *= window.innerHeight;
      const max = document.documentElement.scrollHeight - window.innerHeight; if (max <= 0) return;
      event.preventDefault(); const delta = Math.max(-180, Math.min(180, event.deltaY));
      target = clamp(target + delta * 0.72); animating = true; wake();
    };
    const onScroll = () => { if (!animating && !raf) { current = window.scrollY; target = current; } };
    window.addEventListener('wheel', onWheel, { passive: false }); window.addEventListener('scroll', onScroll, { passive: true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener('wheel', onWheel); window.removeEventListener('scroll', onScroll); };
  }, []);
}

function scrollToSection(id) {
  const el = document.getElementById(id); if (!el) return;
  const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 72); window.scrollTo({ top, behavior: 'smooth' });
}

function Reveal({ children, className = "", delay = 0, y = 40 }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.18 }} transition={{ duration: 0.8, delay, ease }}>
      {children}
    </motion.div>
  );
}

function SectionMarker({ number, children }) {
  return <div className="section-marker"><span>{number}</span><i />{children}</div>;
}

function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    fn(); window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  const links = [["about", "About"], ["skills", "Skills"], ["research", "Research"], ["projects", "Projects"], ["recognition", "Recognition"], ["certifications", "Credentials"], ["contact", "Contact"]];
  return <>
    <nav className={`nav ${scrolled ? "nav-scrolled" : ""}`} aria-label="Primary navigation">
      <button className="brand brand-button" onClick={() => scrollToSection("top")} aria-label="Back to top"><img className="brand-emblem" src="/assets/sjah-emblem.webp" alt="" /><span className="brand-wordmark">SJAH<span>.</span></span></button>
      <div className="nav-links">{links.map(([id, label]) => <button key={id} className="nav-anchor" onClick={() => scrollToSection(id)}>{label}</button>)}</div>
      <div className="nav-right">
        <a className="nav-resume" href={profile.resume} target="_blank" rel="noreferrer">Resume <ArrowUpRight size={14} /></a>
        <button className="menu-button" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open}><Menu size={21} /></button>
      </div>
    </nav>
    <AnimatePresence>{open && <motion.div className="mobile-menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <button className="mobile-close" onClick={() => setOpen(false)}><X size={24} /></button>
      <div className="mobile-menu-inner">
        <span className="micro">NAVIGATE / PORTFOLIO</span>
        {links.map(([id, label], i) => <motion.button key={id} className="mobile-anchor" onClick={() => { setOpen(false); scrollToSection(id); }} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07 }}>{String(i + 1).padStart(2, "0")} <span>{label}</span></motion.button>)}
      </div>
    </motion.div>}</AnimatePresence>
  </>;
}

function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -130]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  return <section ref={ref} className="hero" id="top">
    <div className="hero-grid" />
    <div className="hero-noise" />
    <motion.div className="hero-content" style={{ y, opacity }}>
      <Reveal><div className="hero-brand-lockup"><img src="/assets/sjah-emblem.webp" alt="SJAH gold monogram" /><span>SHAIK JOUZIA AFREEN H <i> / </i> SJAH</span></div><p className="hero-kicker">PROOF THAT I DO MORE THAN JUST CODE.</p></Reveal>
      <Reveal delay={0.08}><h1>Shaik Jouzia<br /><em>Afreen H</em></h1></Reveal>
      <Reveal delay={0.16}><p className="hero-sub">{profile.tagline}</p></Reveal>
      <Reveal delay={0.24}><p className="hero-copy">{profile.statement}</p></Reveal>
      <Reveal delay={0.32}><div className="hero-actions"><button onClick={() => scrollToSection("projects")} className="solid-link">Explore the work <ArrowDown size={15} /></button><button onClick={() => scrollToSection("contact")} className="text-link">Let's connect <ArrowUpRight size={15} /></button></div></Reveal>
    </motion.div>
    <div className="hero-side">SCROLL TO EXPLORE <span>↓</span></div>
    <div className="hero-count">01 / 09</div>
  </section>;
}

function About() {
  return <section className="about section" id="about">
    <div className="wrap">
      <SectionMarker number="01">ABOUT</SectionMarker>
      <div className="about-lead">
        <Reveal><h2>I'd rather let the <span>work</span> do the talking.</h2></Reveal>
        <Reveal delay={0.08}><p>AI builder, software developer and creative technologist. I like taking a rough idea, giving it structure, then making it feel unmistakably alive.</p></Reveal>
      </div>
      <div className="about-grid">
        {about.map((item, i) => <Reveal key={item.label} delay={i * 0.08} className="about-item">
          <span className="about-number">0{i + 1}</span><span className="micro">{item.label}</span><h3>{item.title}</h3><p>{item.body}</p>
        </Reveal>)}
      </div>
    </div>
  </section>;
}

function useMarquee(ref, { speed = 42, reverse = false } = {}) {
  const position = useRef(0);
  const hovering = useRef(false);
  const raf = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const track = el.querySelector('.skill-track, .cert-track');
    if (!track) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const motionSpeed = reduceMotion ? speed * 0.45 : speed;

    const onEnter = () => { hovering.current = true; };
    const onLeave = () => { hovering.current = false; };
    el.addEventListener('pointerenter', onEnter);
    el.addEventListener('pointerleave', onLeave);

    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min(now - last, 32) / 1000;
      last = now;
      const factor = hovering.current ? 0.3 : 1;
      position.current += (reverse ? 1 : -1) * motionSpeed * factor * dt;
      const loopWidth = track.scrollWidth / 2;
      if (loopWidth > 0) {
        if (reverse && position.current >= 0) position.current -= loopWidth;
        if (!reverse && position.current <= -loopWidth) position.current += loopWidth;
      }
      track.style.transform = `translate3d(${position.current}px,0,0)`;
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf.current);
      el.removeEventListener('pointerenter', onEnter);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, [ref, speed, reverse]);

  return position;
}

function SkillRow({ row, reverse = false, speed = 32 }) {
  const viewportRef = useRef(null);
  useMarquee(viewportRef, { speed, reverse });
  const items = [...row[1], ...row[1]];
  return <div className="skill-row-wrap">
    <div className="skill-row-label">{row[0]}</div>
    <div ref={viewportRef} className="skill-marquee">
      <div className="skill-track">
        {items.map((name, i) => {
          const Icon = skillIcon(name);
          return <div className="skill-pill" key={`${name}-${i}`}><span className="skill-icon"><Icon size={18} /></span><span>{name}</span></div>;
        })}
      </div>
    </div>
  </div>;
}

function Skills() {
  return <section className="skills section" id="skills">
    <div className="wrap wide">
      <SectionMarker number="02">SKILLS / SYSTEMS</SectionMarker>
      <Reveal><div className="section-title-line"><h2>The stack keeps <span>moving.</span></h2><p>Hover or touch a skill. The wall slows down so the selected tool comes forward.</p></div></Reveal>
    </div>
    <div className="skills-wall">
      {skillRows.map((row, i) => <SkillRow key={row[0]} row={row} reverse={i % 2 === 1} speed={30 + i * 4} />)}
    </div>
  </section>;
}

function Research() {
  return <section className="research section" id="research">
    <div className="wrap wide">
      <SectionMarker number="04">RESEARCH / PUBLICATIONS</SectionMarker>
      <Reveal><div className="section-title-line"><h2>Evidence, <span>not assumptions.</span></h2><p>Published work and empirical studies. Each entry states what was tested — and what the results do not establish.</p></div></Reveal>
      <div className="research-grid">
        {research.map((item, i) => <Reveal key={item.id} delay={i * 0.06}>
          <article className="research-card">
            <div className="research-card-top"><span>{item.date}</span><span>0{i + 1}</span></div>
            <h3>{item.title}</h3>
            <p className="research-summary">{item.summary}</p>
            <div className="research-scope"><span>RESEARCH SCOPE</span><p>{item.scope}</p></div>
            <div className="tag-row">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
            <div className="research-links"><a href={item.url} target="_blank" rel="noreferrer">Publication <ArrowUpRight size={13} /></a>{item.repo && <a href={item.repo} target="_blank" rel="noreferrer">Repository <Github size={13} /></a>}</div>
          </article>
        </Reveal>)}
      </div>
    </div>
  </section>;
}

function Recognition() {
  return <section className="recognition section" id="recognition">
    <div className="wrap wide">
      <SectionMarker number="06">RECOGNITION / RESULTS</SectionMarker>
      <Reveal><div className="section-title-line"><h2>Recognition, <span>participation & progress.</span></h2><p>Prize results, competition placements and confirmed programme participation — clearly distinguished from submissions and ongoing work.</p></div></Reveal>
      <div className="recognition-grid">
        {recognition.map((item, i) => <Reveal key={item.id} delay={i * 0.05}>
          <article className="recognition-card">
            <div className="recognition-card-top"><span>{item.date}</span><Sparkles size={15} /></div>
            <h3>{item.title}</h3>
            <p className="recognition-issuer">{item.issuer}</p>
            <p className="recognition-detail">{item.detail}</p>
            {item.url && <a href={item.url} target="_blank" rel="noreferrer">View evidence <ArrowUpRight size={13} /></a>}
          </article>
        </Reveal>)}
      </div>
    </div>
  </section>;
}
function ProjectCard({ project, index, onOpen }) {
  return <motion.article className="project-card" initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.8, delay: index * 0.06, ease }} whileHover={{ y: -8 }}>
    <div className="project-media">
      <div className="project-browser"><span /><span /><span /><b>{project.live.replace(/^https?:\/\//, "").replace(/\/$/, "")}</b></div>
      {project.live ? <img className="project-preview-image" src={"https://image.thum.io/get/width/1400/crop/900/" + project.live} alt={project.title + " live website preview"} loading="lazy" /> : <div className="project-preview-fallback"><Layers3 size={24} /><span>REPOSITORY / RESEARCH</span></div>}
      {project.live && <div className="project-preview-fallback"><Globe2 size={24} /><span>LIVE PREVIEW</span></div>}
      <div className="project-media-overlay" />
      <button className="preview-expand" onClick={() => onOpen(project)} aria-label={`Open ${project.title}`}><ArrowUpRight size={18} /></button>
    </div>
    <div className="project-meta"><span>{project.num}</span><span>{project.category}</span></div>{project.status && <div className="project-status">{project.status}</div>}
    <h3>{project.title}</h3>
    <p>{project.description}</p>
    <div className="tag-row">{project.tags.map(t => <span key={t}>{t}</span>)}</div>
    <div className="project-links">{project.github && <a href={project.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} /></a>}<button onClick={() => onOpen(project)}>Inspect <MoveRight size={14} /></button></div>
  </motion.article>;
}

function ProjectModal({ project, onClose }) {
  useEffect(() => { document.body.style.overflow = "hidden"; return () => { document.body.style.overflow = ""; }; }, []);
  return <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
    <motion.div className="project-modal" initial={{ opacity: 0, scale: 0.94, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.94, y: 30 }} transition={{ duration: 0.45, ease }} onClick={e => e.stopPropagation()}>
      <button className="modal-close" onClick={onClose}><X size={20} /></button>
      <div className="modal-preview">{project.live ? <><img src={"https://image.thum.io/get/width/1800/crop/1100/" + project.live} alt={project.title + " live website preview"} /><a className="modal-live" href={project.live} target="_blank" rel="noreferrer">OPEN LIVE SITE <ExternalLink size={14} /></a></> : <div className="modal-project-placeholder"><Layers3 size={34} /><span>{project.category}</span><b>{project.title}</b></div>}</div>
      <div className="modal-body"><div><span className="micro">{project.num} / {project.category}</span><h2>{project.title}</h2><p>{project.description}</p></div><div className="tag-row">{project.tags.map(t => <span key={t}>{t}</span>)}</div><div className="modal-actions">{project.live && <a href={project.live} target="_blank" rel="noreferrer">Open live site <ExternalLink size={15} /></a>}{project.github && <a href={project.github} target="_blank" rel="noreferrer">View source <Github size={15} /></a>}</div></div>
    </motion.div>
  </motion.div>;
}

function Projects({ projects }) {
  const [active, setActive] = useState(null);
  return <section className="projects section" id="projects">
    <div className="wrap wide">
      <SectionMarker number="05">SELECTED WORK</SectionMarker>
      <Reveal><div className="section-title-line"><h2>Systems I've <span>built.</span></h2><p>A focused selection across AI systems, applied research, backend engineering and collaborative software.</p></div></Reveal>
      <div className="project-grid">{projects.map((p, i) => <ProjectCard key={p.id} project={p} index={i} onOpen={setActive} />)}</div>
      <Reveal><div className="repo-banner"><div><span className="micro">THE REST OF THE ARCHIVE</span><h3>Want to see what else I built?</h3></div><a href={profile.github} target="_blank" rel="noreferrer">Browse GitHub <Github size={16} /></a></div></Reveal>
    </div>
    <AnimatePresence>{active && <ProjectModal project={active} onClose={() => setActive(null)} />}</AnimatePresence>
  </section>;
}

function CertificateCard({ cert, onOpen, active }) {
  return <motion.button className={`cert-card ${active ? "active" : ""}`} onClick={() => onOpen(cert)} whileHover={{ y: -10, scale: 1.02 }} whileTap={{ scale: 0.98 }}>
    <div className="cert-art">
      {cert.image ? <img src={cert.image} alt="" loading="lazy" /> : <div className="cert-art-placeholder"><FileCheck2 size={28} /></div>}
      <span>{cert.category}</span>
    </div>
    <div className="cert-info"><span className="micro">{cert.date}</span><h3>{cert.title}</h3><p>{cert.issuer}</p><b>VIEW CREDENTIAL <ArrowUpRight size={12} /></b></div>
  </motion.button>;
}

function Certificates({ certifications }) {
  const [category, setCategory] = useState("All");
  const [active, setActive] = useState(null);
  const viewportRef = useRef(null);
  const position = useMarquee(viewportRef, { speed: 42 });
  const categories = ["All", ...Array.from(new Set(certifications.map(c => c.category)))];
  const filtered = useMemo(() => category === "All" ? certifications : certifications.filter(c => c.category === category), [category]);

  useEffect(() => {
    position.current = 0;
    const track = viewportRef.current?.querySelector('.cert-track');
    if (track) track.style.transform = 'translate3d(0,0,0)';
  }, [category, position]);

  const nudge = (direction) => {
    const track = viewportRef.current?.querySelector('.cert-track');
    if (!track) return;
    const loopWidth = track.scrollWidth / 2;
    position.current += direction * 310;
    if (position.current <= -loopWidth) position.current += loopWidth;
    if (position.current >= 0) position.current -= loopWidth;
    track.style.transform = `translate3d(${position.current}px,0,0)`;
  };

  return <section className="certs section" id="certifications">
    <div className="wrap wide">
      <SectionMarker number="07">CREDENTIAL VAULT</SectionMarker>
      <Reveal><div className="section-title-line"><h2>Proof, <span>not claims.</span></h2><p>Credentials keep moving. Hover to slow them down, use the arrows to browse, or click a credential to inspect it.</p></div></Reveal>
      <div className="cert-filters">{categories.map(c => <button key={c} className={category === c ? "selected" : ""} onClick={() => setCategory(c)}>{c}</button>)}</div>
    </div>
    <div className="cert-stage">
      <button className="cert-arrow cert-arrow-left" onClick={() => nudge(1)} aria-label="Previous certificates"><ArrowLeft size={18} /></button>
      <div ref={viewportRef} className="cert-viewport">
        <div className="cert-track">{[...filtered, ...filtered].map((cert, i) => <CertificateCard key={`${cert.id}-${i}`} cert={cert} onOpen={setActive} active={active?.id === cert.id} />)}</div>
      </div>
      <button className="cert-arrow cert-arrow-right" onClick={() => nudge(-1)} aria-label="Next certificates"><ArrowRight size={18} /></button>
    </div>
    <div className="cert-note"><span>CLICK A CREDENTIAL</span><i /> <span>ARROWS TO BROWSE</span></div>
    <AnimatePresence>{active && <CertModal cert={active} onClose={() => setActive(null)} />}</AnimatePresence>
  </section>;
}

function CertModal({ cert, onClose }) {
  useEffect(() => { document.body.style.overflow = "hidden"; return () => { document.body.style.overflow = ""; }; }, []);
  return <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
    <motion.div className="cert-modal" initial={{ opacity: 0, scale: .95, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: .95, y: 30 }} transition={{ duration: .45, ease }} onClick={e => e.stopPropagation()}>
      <div className="cert-modal-head"><div><span className="micro">{cert.category} / {cert.date}</span><h2>{cert.title}</h2><p>{cert.issuer}</p></div><button className="modal-close" onClick={onClose}><X size={20} /></button></div>
      <div className="cert-document">
        {cert.image ? <img src={cert.image} alt={`${cert.title} certificate`} /> : <div className="cert-document-fallback"><FileCheck2 size={34} /><p>This credential opens on the issuer platform.</p></div>}
      </div>
      {cert.url ? <a className="cert-open" href={cert.url} target="_blank" rel="noreferrer">Open original credential <ExternalLink size={15} /></a> : <p className="cert-open-note">Credential record listed; a public verification link is not connected.</p>}
    </motion.div>
  </motion.div>;
}

function PeakThought() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const blur = useTransform(scrollYProgress, [0.15, 0.45, 0.7], [14, 0, 2]);
  const opacity = useTransform(scrollYProgress, [0.12, 0.35, 0.75], [0.25, 1, 1]);
  const scale = useTransform(scrollYProgress, [0.15, 0.5], [0.92, 1]);
  return <section ref={ref} className="peak section"><div className="peak-bg" /><div className="wrap"><SectionMarker number="08">PEAK THOUGHT</SectionMarker><div className="peak-center"><motion.p style={{ filter: useTransform(blur, v => `blur(${v}px)`), opacity, scale }}>{peakThought}</motion.p><span>THE THING I KEEP COMING BACK TO</span></div></div></section>;
}

function Contact() {
  return <section className="contact section" id="contact">
    <div className="contact-glow" />
    <div className="wrap wide">
      <SectionMarker number="09">LET'S BUILD</SectionMarker>
      <div className="contact-grid">
        <div className="contact-copy"><Reveal><h2>Have something<br /><span>worth building?</span></h2></Reveal><Reveal delay={.08}><p>Opportunities, collaborations, interesting problems, internships, or a genuinely good idea — send it over.</p></Reveal><div className="contact-direct"><a href={`mailto:${profile.email}`}><Mail size={17} />{profile.email}</a><a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} />github.com/jouzia</a></div></div>
        <Reveal delay={.1}><form className="contact-form" action="https://formsubmit.co/jouziaafreenh@gmail.com" method="POST">
          <input type="hidden" name="_subject" value="New portfolio message — Jouzia" /><input type="hidden" name="_template" value="table" /><input type="hidden" name="_captcha" value="false" /><input type="hidden" name="_next" value="https://portfolio-sjha.vercel.app/#contact" />
          <label><span>YOUR EMAIL</span><input required type="email" name="email" placeholder="you@company.com" /></label>
          <label><span>MESSAGE</span><textarea required name="message" rows="6" placeholder="Tell me what you're building..."></textarea></label>
          <button type="submit">SEND MESSAGE <Send size={15} /></button>
        </form></Reveal>
      </div>
    </div>
  </section>;
}

function Footer() {
  return <footer className="footer">
    <div className="wrap footer-inner">
      <div className="footer-brand"><img src="/assets/sjah-emblem.webp" alt="SJAH brand emblem" /><div><strong>SJAH<span>.</span></strong><p>AI ENGINEERING · RESEARCH · SOFTWARE</p></div></div>
      <div className="footer-links">
        <button className="footer-top" onClick={() => scrollToSection("top")}>BACK TO TOP <ArrowUpRight size={13} /></button>
        <a href={profile.github} target="_blank" rel="noreferrer">GITHUB</a>
        <a href={`mailto:${profile.email}`}>EMAIL</a>
        <a href="/admin">CONTENT STUDIO</a>
      </div>
      <small>© {new Date().getFullYear()} Shaik Jouzia Afreen H</small>
    </div>
  </footer>;
}

export default function App() {
  useSmoothWheel();
  const { projects, certifications } = usePortfolioContent();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  return <div className="app"><motion.div className="progress" style={{ scaleX: progress }} /><Nav /><aside className="brand-rail" aria-label="SJAH brand"><img src="/assets/sjah-emblem.webp" alt="" /><span>SJAH</span></aside><main><Hero /><About /><Skills /><ProfileWidgets /><Research /><Projects projects={projects} /><Recognition /><Certificates certifications={certifications} /><PeakThought /><Contact /></main><Footer /></div>;
}
