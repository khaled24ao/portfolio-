import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { motion, useScroll, useSpring, useInView } from 'framer-motion';

/* ═══════ DATA ═══════ */
const projects = [
  {
    name: 'Nexus Pro', desc: 'Full-stack AI chat with real-time SSE streaming, multi-session management, JWT authentication, 3 themes, markdown export, response rating, and full-text search across all conversations.',
    tech: ['Python', 'Flask', 'Groq API', 'SQLite', 'JWT', 'SSE'], icon: '💬', color: '#00e5ff',
    stats: { 'Architecture': 'MVC + Services', 'Auth': 'JWT Secure', 'Streaming': 'SSE Real-time' },
    github: 'https://github.com/khaled24ao/nexus-pro'
  },
  {
    name: 'SupportAI', desc: 'RAG-powered document Q&A system. Upload PDF/TXT, ask questions in natural language. Vector embeddings via ChromaDB for semantic retrieval, LLM for contextual generation. 94% test coverage.',
    tech: ['Python', 'ChromaDB', 'LLaMA', 'Docker', 'RAG', 'pytest'], icon: '🔍', color: '#9945ff',
    stats: { 'Test Coverage': '94%', 'Vector DB': 'ChromaDB', 'Upload': 'PDF & TXT' },
    github: 'https://github.com/khaled24ao/support-ai'
  },
  {
    name: 'MeetingAI', desc: 'Meeting intelligence — transforms audio recordings into actionable insights. Whisper transcription at 95%+ accuracy, then LLM extraction of summaries, action items with owners & deadlines.',
    tech: ['Python', 'Whisper', 'LLaMA 3.1', 'Audio Processing', 'Flask'], icon: '🎙️', color: '#ff2d87',
    stats: { 'Transcription': '95%+ Acc', 'Formats': 'MP3 WAV M4A', 'Output': 'Action Items' },
    github: 'https://github.com/khaled24ao/meeting-ai'
  },
  {
    name: 'CodeReviewAI', desc: 'Automated code analysis supporting 7+ languages. Detects bugs, security vulnerabilities, performance issues. Quality scoring 1-10, line-by-line suggestions, OpenAPI documentation.',
    tech: ['Python', 'LLaMA 3.1', 'Swagger', 'REST API', 'Rate Limiting'], icon: '🛡️', color: '#00ffaa',
    stats: { 'Languages': '7+ Supported', 'Scoring': '1-10 Quality', 'Docs': 'Swagger/OpenAPI' },
    github: 'https://github.com/khaled24ao/CodeReviewAI'
  },
  {
    name: 'FlowPilot', desc: 'AI-powered browser automation agent. Uses Playwright for real browser control and Groq LLMs for structured reasoning to execute complex web workflows autonomously with live streaming.',
    tech: ['Python', 'FastAPI', 'Playwright', 'Groq', 'React'], icon: '🤖', color: '#ff6b35',
    stats: { 'Engine': 'Playwright', 'Reasoning': 'Structured AI', 'Execution': 'Real-time' },
    github: 'https://github.com/khaled24ao/FlowPilot'
  },
  {
    name: 'MultiAgent Research', desc: 'Multi-agent AI research system with 4 specialist agents (Researcher, Analyst, Writer, Reviewer) that collaborate to automatically generate structured reports on any topic.',
    tech: ['Python', 'Multi-Agent', 'AI Orchestration', 'Groq', 'Web Search'], icon: '🔬', color: '#7b68ee',
    stats: { 'Agents': '4 Specialists', 'Pipeline': 'Research → Report', 'Output': 'Structured' },
    github: 'https://github.com/khaled24ao/multi-agent-research'
  },
  {
    name: 'MCP Server', desc: 'Production-ready MCP Server with 6 AI-powered tools (web search, file manager, code runner) compatible with Claude Desktop and any MCP client.',
    tech: ['Python', 'MCP Protocol', 'DuckDuckGo', 'Groq', 'Sandbox'], icon: '🔌', color: '#00c9a7',
    stats: { 'Tools': '6 AI-Powered', 'Protocol': 'MCP Standard', 'Clients': 'Claude & Any MCP' },
    github: 'https://github.com/khaled24ao/mcp-server'
  },
  {
    name: 'PageAI', desc: 'AI-powered Chrome extension that summarizes, translates, and answers questions about any webpage using Groq API. Works on any site without leaving the browser.',
    tech: ['JavaScript', 'Chrome Extension', 'Groq API', 'Content Scripts'], icon: '📄', color: '#e040fb',
    stats: { 'Platform': 'Chrome Extension', 'Features': 'Summarize & Q&A', 'API': 'Groq' },
    github: 'https://github.com/khaled24ao/pageai'
  },
  {
    name: 'Galaxy Portfolio', desc: 'GALAXY OS — Next-gen 3D interactive portfolio with cinematic space environment, realistic black hole, orbital rings, and AAA Cyberpunk HUD UI built with React Three Fiber.',
    tech: ['React', 'Three.js', 'React Three Fiber', 'GLSL', 'Framer Motion'], icon: '🌌', color: '#00e5ff',
    stats: { 'Engine': 'Three.js + R3F', 'Experience': 'Cinematic 3D', 'UI': 'Cyberpunk HUD' },
    github: 'https://github.com/khaled24ao/galaxy-portfolio'
  },
];

const skills = [
  { category: 'Backend', icon: '⚙️', items: ['Python', 'Flask', 'FastAPI', 'REST APIs', 'SQLAlchemy', 'JWT Auth'] },
  { category: 'AI & LLM', icon: '🧠', items: ['LLaMA 3.1', 'Groq API', 'RAG', 'ChromaDB', 'Whisper', 'Prompt Eng.'] },
  { category: 'DevOps', icon: '🚀', items: ['Docker', 'GitHub Actions', 'CI/CD', 'Linux', 'Nginx'] },
  { category: 'Frontend', icon: '🎨', items: ['JavaScript', 'React', 'HTML/CSS', 'Three.js', 'Responsive'] },
  { category: 'Databases', icon: '🗄️', items: ['SQLite', 'PostgreSQL', 'ChromaDB', 'Redis'] },
  { category: 'Tools', icon: '🔧', items: ['Git', 'VS Code', 'Postman', 'pytest', 'Swagger'] },
];

const contacts = [
  { label: 'GitHub', value: 'github.com/khaled24ao', icon: '🔗', href: 'https://github.com/khaled24ao' },
  { label: 'LinkedIn', value: 'Khaled Mohamed', icon: '💼', href: 'https://www.linkedin.com/in/khaled-mohamed-7a0242317' },
  { label: 'Email', value: 'Get in touch', icon: '📧', href: 'mailto:khaled@example.com' },
];

const roles = ['AI Engineer', 'Backend Developer', 'LLM Integrator', 'RAG Architect', 'Python Developer'];

/* ═══════ HOOKS ═══════ */
function useTypewriter(words, typingSpeed = 80, pauseTime = 2000) {
  const [text, setText] = useState('');
  const [wordIdx, setWordIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const word = words[wordIdx];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setText(word.slice(0, text.length + 1));
        if (text.length + 1 === word.length) setTimeout(() => setIsDeleting(true), pauseTime);
      } else {
        setText(word.slice(0, text.length - 1));
        if (text.length === 0) { setIsDeleting(false); setWordIdx((wordIdx + 1) % words.length); }
      }
    }, isDeleting ? 40 : typingSpeed);
    return () => clearTimeout(timeout);
  }, [text, wordIdx, isDeleting, words, typingSpeed, pauseTime]);

  return text;
}

function Reveal({ children, className, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div ref={ref} className={className}
      initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

/* ═══════ ICONS ═══════ */
const GithubIcon = ({ s = 18 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>;
const ArrowIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17l9.2-9.2M17 17V7H7" /></svg>;

/* ═══════ CURSOR GLOW ═══════ */
function CursorGlow() {
  const ref = useRef(null);
  useEffect(() => {
    const move = (e) => {
      if (ref.current) { ref.current.style.left = e.clientX + 'px'; ref.current.style.top = e.clientY + 'px'; }
    };
    window.addEventListener('mousemove', move, { passive: true });
    return () => window.removeEventListener('mousemove', move);
  }, []);
  return <div ref={ref} className="cursor-glow" />;
}

/* ═══════ FLOATING ORBS ═══════ */
function FloatingOrbs() {
  return (
    <div className="orbs">
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />
      <div className="orb orb-4" />
    </div>
  );
}

/* ═══════ SPARKLES ═══════ */
function Sparkles() {
  const sparks = useMemo(() => [
    { id:1, x:'12%', y:'18%', dur:'4s', delay:'0s',   size:3 },
    { id:2, x:'87%', y:'12%', dur:'3s', delay:'-1s',  size:2 },
    { id:3, x:'70%', y:'35%', dur:'5s', delay:'-2s',  size:4 },
    { id:4, x:'25%', y:'72%', dur:'3.5s',delay:'-0.5s',size:2 },
    { id:5, x:'55%', y:'60%', dur:'4.5s',delay:'-3s', size:3 },
    { id:6, x:'92%', y:'78%', dur:'3s', delay:'-1.5s',size:2 },
  ], []);
  return (
    <>
      {sparks.map(s => (
        <div key={s.id} className="sparkle" style={{
          left:s.x, top:s.y,
          width:s.size+'px', height:s.size+'px',
          animationDuration: s.dur, animationDelay: s.delay
        }} />
      ))}
    </>
  );
}

/* ═══════ CSS PARTICLES ═══════ */
function ParticleField() {
  const particles = useMemo(() => Array.from({ length: 30 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    size: Math.random() * 2 + 1,
    drift: `${(Math.random() - 0.5) * 100}px`,
    duration: Math.random() * 10 + 15 + 's',
    delay: `-${Math.random() * 20}s`,
    color: ['#00e5ff', '#9945ff', '#ff2d87'][Math.floor(Math.random() * 3)]
  })), []);
  
  return (
    <div className="particles">
      {particles.map(p => (
        <div key={p.id} className="particle" style={{
          left: p.left,
          width: p.size + 'px', height: p.size + 'px',
          background: p.color,
          animationDuration: p.duration,
          animationDelay: p.delay
        }} />
      ))}
    </div>
  );
}



/* ═══════ PROJECT CARD WITH TILT + SPOTLIGHT ═══════ */
function ProjectCard({ p, delay }) {
  const cardRef = useRef(null);
  const spotRef = useRef(null);

  const handleMove = useCallback((e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left, y = e.clientY - rect.top;
    const cx = rect.width / 2, cy = rect.height / 2;
    const rotateX = ((y - cy) / cy) * -6;
    const rotateY = ((x - cx) / cx) * 6;
    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    if (spotRef.current) {
      spotRef.current.style.background = `radial-gradient(circle 250px at ${x}px ${y}px, rgba(153,69,255,0.12), transparent)`;
    }
  }, []);

  const handleLeave = useCallback(() => {
    if (cardRef.current) cardRef.current.style.transform = '';
  }, []);

  return (
    <Reveal delay={delay}>
      <div className="project-card" ref={cardRef} onMouseMove={handleMove} onMouseLeave={handleLeave}
        style={{ '--card-accent': p.color }}>
        <div className="card-spotlight" ref={spotRef} />
        <div className="project-header">
          <div className="project-icon" style={{ background: `${p.color}12`, border: `1px solid ${p.color}25` }}>{p.icon}</div>
          <div className="project-links">
            <a href={p.github} target="_blank" rel="noopener noreferrer" className="project-link" title="Source Code"><GithubIcon s={16} /></a>
          </div>
        </div>
        <h3 className="project-name">{p.name}</h3>
        <p className="project-desc">{p.desc}</p>
        <div className="project-tags">{p.tech.map(t => <span key={t} className="project-tag">{t}</span>)}</div>
        <div className="project-stats">
          {Object.entries(p.stats).map(([k, v]) => (
            <div key={k} className="project-stat">
              <span className="project-stat-value" style={{ color: p.color }}>{v}</span>
              <span className="project-stat-label">{k}</span>
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

/* ═══════ ANIMATED COUNTER ═══════ */
function AnimatedStat({ value, label }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const isNum = /^\d+/.test(value);
  const num = isNum ? parseInt(value) : 0;
  const suffix = isNum ? value.replace(/^\d+/, '') : '';
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView || !isNum) return;
    let start = 0;
    const end = num;
    const duration = 1500;
    const step = (ts) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, isNum, num]);

  return (
    <motion.div ref={ref} className="stat-card" whileHover={{ y: -6, transition: { type: 'spring', stiffness: 300 } }}>
      <div className="stat-value">{isNum ? count + suffix : value}</div>
      <div className="stat-label">{label}</div>
    </motion.div>
  );
}

/* ═══════ NAVBAR ═══════ */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', h, { passive: true });
    return () => window.removeEventListener('scroll', h);
  }, []);
  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <a href="#" className="nav-logo">KM</a>
        <ul className={`nav-links ${open ? 'open' : ''}`}>
          {['About', 'Projects', 'Skills', 'Contact'].map(l => (
            <li key={l}><a href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}>{l}</a></li>
          ))}
        </ul>
        <div className="nav-status"><span className="dot" />Open to work</div>
        <button className="nav-toggle" onClick={() => setOpen(!open)} aria-label="Menu"><span /><span /><span /></button>
      </div>
    </nav>
  );
}

/* ═══════ SECTIONS ═══════ */
function HeroSection() {
  const typed = useTypewriter(roles, 90, 2200);
  return (
    <section className="hero" id="hero">
      <div className="hero-bg-mesh" />
      <div className="hero-grid" />
      <ParticleField />
      <div className="container">
        <motion.div className="hero-content" initial="hidden" animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}>
          <motion.div variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }} className="hero-badge">
            <span className="dot" /> Available for opportunities
          </motion.div>
          <motion.h1 variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8 } } }}>
            Building{' '}<span className="gradient-text">Intelligent Systems</span>{' '}that solve real problems.
          </motion.h1>
          <motion.div variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.6 } } }} className="hero-roles">
            {'> '}{typed}<span className="cursor">_</span>
          </motion.div>
          <motion.p variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }} className="hero-desc">
            I'm <strong>Khaled Mohamed</strong> — I specialize in <strong>LLM integration</strong>,{' '}
            <strong>RAG architectures</strong>, and production-grade <strong>Python APIs</strong>.
          </motion.p>
          <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }} className="hero-buttons">
            <a href="#projects" className="btn btn-primary">View Projects ↓</a>
            <a href="https://github.com/khaled24ao" target="_blank" rel="noopener noreferrer" className="btn btn-secondary"><GithubIcon /> GitHub</a>
            <a href="https://www.linkedin.com/in/khaled-mohamed-7a0242317" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">💼 LinkedIn</a>
          </motion.div>
        </motion.div>
      </div>
      <div className="hero-scroll"><span>Scroll</span><div className="line" /></div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about">
      <div className="container">
        <Reveal><span className="section-label">About</span><h2 className="section-title">A bit about me</h2></Reveal>
        <div className="about-grid">
          <Reveal>
            <div className="about-text">
              <p>I'm a self-taught developer focused on building <strong>production-style AI systems</strong> and backend APIs. I work primarily with <strong>Python, Flask, and FastAPI</strong>, integrating large language models to create tools that solve real-world problems.</p>
              <p>My core expertise is in <strong>LLM integration</strong> — connecting models like LLaMA 3.1 through APIs like Groq to build applications ranging from RAG-based document Q&A to automated code review. I handle the full backend stack: auth, database design, Docker, and API docs.</p>
              <p>Currently seeking <strong>Backend or AI Engineering</strong> opportunities where I can contribute to building intelligent, scalable systems.</p>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="stats-grid">
              <AnimatedStat value="19+" label="Key Projects" />
              <AnimatedStat value="Python" label="Primary Stack" />
              <AnimatedStat value="RAG" label="AI Specialty" />
              <AnimatedStat value="Docker" label="Containerized" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section id="projects" style={{ background: 'var(--bg-2)' }}>
      <div className="container">
        <Reveal>
          <span className="section-label">Work</span>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-desc">Selected projects showcasing full-stack development, AI integration, and production-grade engineering.</p>
        </Reveal>
        <div className="projects-grid">
          {projects.map((p, i) => <ProjectCard key={p.name} p={p} delay={i * 0.1} />)}
        </div>
        <Reveal delay={0.3}>
          <div style={{ textAlign: 'center', marginTop: 56 }}>
            <a href="https://github.com/khaled24ao?tab=repositories" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              View All Repositories <ArrowIcon />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function SkillsSection() {
  return (
    <section id="skills">
      <div className="container">
        <Reveal><span className="section-label">Expertise</span><h2 className="section-title">Technical Skills</h2>
          <p className="section-desc">Technologies I use to build intelligent backend systems and AI-powered applications.</p></Reveal>
        <div className="skills-grid">
          {skills.map((cat, i) => (
            <Reveal key={cat.category} delay={i * 0.06}>
              <div className="skill-category">
                <div className="skill-cat-header"><div className="skill-cat-icon">{cat.icon}</div><span className="skill-cat-name">{cat.category}</span></div>
                <div className="skill-tags">{cat.items.map(item => <motion.span key={item} className="skill-tag" whileHover={{ y: -3, scale: 1.05 }}>{item}</motion.span>)}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="contact-grid">
          <div>
            <Reveal><span className="section-label">Contact</span><h2 className="section-title">Let's work together</h2>
              <div className="contact-text">
                <p>I'm currently open to <strong>backend engineering</strong> and <strong>AI engineering</strong> opportunities — full-time, freelance, or internships.</p>
                <p>Whether you need AI-powered products, backend expertise, or just want to chat about tech — reach out.</p>
              </div>
            </Reveal>
          </div>
          <div>
            <div className="contact-links">
              {contacts.map((c, i) => (
                <Reveal key={c.label} delay={i * 0.1}>
                  <a href={c.href} target="_blank" rel="noopener noreferrer" className="contact-link">
                    <div className="contact-link-icon">{c.icon}</div>
                    <div className="contact-link-info"><div className="contact-link-label">{c.label}</div><div className="contact-link-value">{c.value}</div></div>
                    <span className="arrow">→</span>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════ APP ═══════ */
export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 50 });
  return (
    <>
      <FloatingOrbs />
      <Sparkles />
      <ParticleField />
      <CursorGlow />
      <div className="noise" />
      <div className="vignette" />
      <motion.div className="scroll-progress" style={{ scaleX }} />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <footer className="footer"><div className="container"><p>Built by <span className="gradient-text">Khaled Mohamed</span> · {new Date().getFullYear()}</p></div></footer>
    </>
  );
}
