import { useEffect, useRef, useState } from "react";
import { motion, useInView as useFramerInView } from "framer-motion";
import "./app.css";

// ── Data ────────────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Qualifications", href: "#qualifications" },
  { label: "Contact", href: "#contact" },
];

const SKILLS = [
  { name: "React", category: "Frontend" },
  { name: "JavaScript", category: "Frontend" },
  { name: "HTML / CSS", category: "Frontend" },
  { name: "Tailwind CSS", category: "Frontend" },
  { name: "Python", category: "Backend" },
  { name: "FastAPI", category: "Backend" },
  { name: "SQL / NoSQL", category: "Backend" },
  { name: "PHP", category: "Backend" },
  { name: "C++", category: "Backend" },
  { name: "Java", category: "Backend" },
  { name: "Git / GitHub", category: "Tools" },
  { name: "Linux CLI", category: "Tools" },
  { name: "Windows CLI", category: "Tools" },
  { name: "VM Environments", category: "Tools" },
  { name: "Change Management", category: "Enterprise" },
  { name: "Incident Management", category: "Enterprise" },
  { name: "Enterprise IT Support", category: "Enterprise" },
  { name: "Prompt Engineering", category: "AI" },
  { name: "OpenRouter API Integration", category: "AI" },
];

const EXPERIENCE = [
  {
    title: "Application Support Engineer",
    company: "ESB",
    unit: "Graduate — Enterprise Services Unit",
    dates: "Sep 2024 – Present",
    type: "Full-time",
    responsibilities: [
      "Providing technical expertise for complex support issues across Tier 1 critical applications.",
      "Executing daily checks and preventative maintenance to keep systems operational and secure.",
      "Triaging requests, monitoring team workflows, and assigning tickets with urgency.",
      "Troubleshooting application performance issues and performing root cause analysis.",
      "Logging activity in MSM and supporting change management through CAB processes.",
    ],
    tech: ["Enterprise IT", "Change Management", "Incident Management", "MSM", "Root Cause Analysis", "Python", "SQL", "PowerShell"],
  },
  {
    title: "Software Developer",
    company: "Z12 Performance",
    unit: "Freelance",
    dates: "Sep 2022 – May 2023",
    type: "Freelance",
    responsibilities: [
      "Designed and developed web software tailored to client requirements.",
      "Built and maintained performant frontend and backend systems.",
      "Worked directly with stakeholders to translate ideas into working products.",
    ],
    tech: ["React", "JavaScript", "Python", "SQL", "PowerShell"],
  },
  {
    title: "Software Automation Engineering Intern",
    company: "Johnson & Johnson Vision Care",
    unit: "Engineering",
    dates: "May 2021 – Jan 2022",
    type: "Internship",
    responsibilities: [
      "Developed automation scripts to support engineering workflows.",
      "Collaborated with cross-functional teams in a regulated manufacturing environment.",
      "Contributed to process improvement through software automation.",
    ],
    tech: ["Python", "Automation", "SQL", "Engineering Systems"],
  },
];

const PROJECTS = [
  {
    name: "SFWeb",
    description: "A full-stack personal site used to show my approach to frontend, backend, and deployment.",
    tech: ["React", "FastAPI", "Python", "Tailwind CSS"],
    category: "Full Stack",
    demo: "https://www.sfweb.ie/",
    github: "https://github.com/seanfitz121",
    image: "/media/sfweb.png",
  },
  {
    name: "PlateProgress",
    description: "A fitness tracking app for logging plate progressions, personal bests, and training history.",
    tech: ["React", "JavaScript", "NoSQL", "Tailwind CSS"],
    category: "Full Stack",
    demo: "https://www.plateprogress.com/",
    github: "https://github.com/seanfitz121",
    image: "/media/plateprogress.jpg",
  },
  {
    name: "BuySmart",
    description: "Irish homebuying toolkit with affordability calculators, market insights, neighborhood reports, and data visualizations.",
    tech: ["Next.js", "Data Visualization", "Data Cleansing", "PostgreSQL", "Tailwind CSS", "ShadCN", "JavaScript"],
    category: "Full Stack",
    demo: "https://buysmart.ie/",
    github: "https://github.com/seanfitz121",
    image: "/media/buysmart.png",
  },
  {
    name: "Apex Gym",
    description: "Frontend static site for a local gym, designed to convert visitors with clear information architecture and compelling visuals.",
    tech: ["Next.js", "TailwindCSS", "ShadCN"],
    category: "Frontend",
    demo: "https://apex-gym-flame.vercel.app/",
    github: "https://github.com/seanfitz121",
    image: "/media/apexgym.png",
  },
  {
    name: "Swift Plumbing Demo",
    description: "A responsive local-business site focused on clear services, contact flow, and mobile usability.",
    tech: ["React", "JavaScript", "HTML/CSS", "Tailwind CSS"],
    category: "Frontend",
    demo: "https://swiftplumbing.replit.app/",
    github: "https://github.com/seanfitz121",
    image: "/media/plumber.png",
  },
  {
    name: "Hireloom",
    description: "AI-powered CV/Resume tailoring and job application platform with personalised document generation and application tracking.",
    tech: ["Next.js", "Auth", "OpenRouter API", "Stripe", "PostgreSQL"],
    category: "AI / GenAI",
    demo: "https://hireloom.app",
    github: "https://github.com/seanfitz121",
    image: "/media/hireloom.png",
  },
];

const QUALIFICATIONS = [
  {
    type: "Degree",
    title: "BSc in Computer Systems",
    institution: "University of Limerick",
    dates: "2019 – 2023",
    detail: "First Class Honours (1:1)|QCA 3.43",
  },
  {
    type: "Current Role",
    title: "IT Graduate Programme",
    institution: "ESB Networks",
    dates: "2023 – Present",
    detail: "Enterprise IT|Tier 1 Applications|Change & Incident Management",
  },
  {
    type: "Experience",
    title: "Software Automation Engineering",
    institution: "Johnson & Johnson Vision Care",
    dates: "2021 – 2022",
    detail: "Regulated Engineering Environment|Python Automation|Cross-Functional Teams",
  },
  {
    type: "Ongoing Learning",
    title: "Cloud & Modern Web Development",
    institution: "Self-directed",
    dates: "2024 – Present",
    detail: "FastAPI|AI Integrations|Cloud Deployment|Production-Grade Full-Stack Systems",
  },
];

const HIGHLIGHTS = [
  { value: "3+", label: "Years in enterprise & product environments" },
  { value: "6", label: "Live portfolio projects shipped" },
  { value: "1:1", label: "First Class Honours - Computer Science" },
];

const PRINCIPLES = [
  { title: "Enterprise support", text: "Experience supporting critical applications with structured troubleshooting and change processes." },
  { title: "Product delivery", text: "I build and ship full-stack web products with practical architecture and maintainable code." },
  { title: "Current focus", text: "Cloud deployment, API integrations, and AI-enabled product features." },
];

// ── Hooks ────────────────────────────────────────────────────────────────────

function useScrollSpy(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY + 160;
      let next = ids[0];
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) next = id;
      });
      setActive(next);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [ids]);
  return active;
}

// ── Reveal wrapper ───────────────────────────────────────────────────────────

function Reveal({ children, delay = 0, className = "", style = {} }) {
  const ref = useRef(null);
  const inView = useFramerInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      className={className}
      style={style}
      initial={{ opacity: 0, y: 22 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: delay / 1000 }}
    >
      {children}
    </motion.div>
  );
}

// ── Icons (SVG inline) ────────────────────────────────────────────────────────

function IconGithub() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.71c-2.78.6-3.37-1.19-3.37-1.19a2.65 2.65 0 0 0-1.11-1.46c-.91-.62.07-.61.07-.61a2.1 2.1 0 0 1 1.54 1.03 2.14 2.14 0 0 0 2.93.84 2.14 2.14 0 0 1 .64-1.34c-2.22-.26-4.56-1.11-4.56-4.95a3.87 3.87 0 0 1 1.03-2.69 3.59 3.59 0 0 1 .1-2.65s.84-.27 2.75 1.03a9.45 9.45 0 0 1 5 0c1.9-1.3 2.74-1.03 2.74-1.03a3.59 3.59 0 0 1 .1 2.65 3.87 3.87 0 0 1 1.03 2.69c0 3.85-2.34 4.69-4.57 4.95a2.4 2.4 0 0 1 .69 1.86v2.76c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
    </svg>
  );
}
function IconLinkedIn() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6.94 8.5H3.56V20h3.38V8.5ZM5.25 3A1.97 1.97 0 1 0 5.3 6.94 1.97 1.97 0 0 0 5.25 3Zm4 5.5V20h3.37v-5.7c0-1.5.28-2.95 2.14-2.95 1.83 0 1.85 1.71 1.85 3.05V20H20V13.7c0-3.09-.66-5.46-4.27-5.46a3.74 3.74 0 0 0-3.36 1.84h-.05V8.5H9.25Z" />
    </svg>
  );
}
function IconMail() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 6.75A1.75 1.75 0 0 1 4.75 5h14.5A1.75 1.75 0 0 1 21 6.75v10.5A1.75 1.75 0 0 1 19.25 19H4.75A1.75 1.75 0 0 1 3 17.25V6.75Zm1.86-.25L12 11.63 19.14 6.5H4.86Zm14.64 1.73-6.99 5a.9.9 0 0 1-1.04 0l-6.97-5v9.02c0 .14.11.25.25.25h14.5a.25.25 0 0 0 .25-.25V8.23Z" />
    </svg>
  );
}
function IconMenu() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}
function IconClose() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}
function IconArrow() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 7l6 5-6 5" />
    </svg>
  );
}
function IconExternalLink() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3" />
    </svg>
  );
}
function IconPhone() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" style={{fill:"currentColor"}}>
      <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.26.2 2.47.57 3.58a1 1 0 0 1-.25 1.01L6.62 10.79Z" />
    </svg>
  );
}
function IconLocation() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" style={{fill:"currentColor"}}>
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7Zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z" />
    </svg>
  );
}
function IconSun() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="4.25" />
      <path d="M12 2.75v2.5M12 18.75v2.5M21.25 12h-2.5M5.25 12h-2.5M18.54 5.46l-1.77 1.77M7.23 16.77l-1.77 1.77M18.54 18.54l-1.77-1.77M7.23 7.23 5.46 5.46" />
    </svg>
  );
}
function IconMoon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.28 14.14A8.75 8.75 0 0 1 9.86 3.72a8.75 8.75 0 1 0 10.42 10.42Z" />
    </svg>
  );
}

// ── Section Heading ──────────────────────────────────────────────────────────

function SectionHeading({ label, title, sub }) {
  return (
    <div className="section-head">
      <p className="section-label">{label}</p>
      <h2 className="section-title">{title}</h2>
      {sub && <p className="section-sub">{sub}</p>}
    </div>
  );
}

// ── Main App ─────────────────────────────────────────────────────────────────

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark" || saved === "light") return saved;
    return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  });
  const active = useScrollSpy(["home", ...NAV_LINKS.map((l) => l.href.slice(1))]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  useEffect(() => {
    const close = () => setMenuOpen(false);
    window.addEventListener("resize", close);
    return () => window.removeEventListener("resize", close);
  }, []);

  const nav = (href) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("fitzgibbonsean2@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch { /* noop */ }
  };

  const skillGroups = SKILLS.reduce((acc, s) => {
    acc[s.category] = acc[s.category] || [];
    acc[s.category].push(s.name);
    return acc;
  }, {});

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>

      {/* Background effects */}
      <div className="grid-bg" aria-hidden="true" />
      <div className="glow-a" aria-hidden="true" />
      <div className="glow-b" aria-hidden="true" />

      <div className="site-wrap">

        {/* ── Header ── */}
        <header className="site-header">
          <div className="nav-inner">
            <button className="brand" onClick={() => nav("#home")} aria-label="Go to top">
              Sean <span>Fitzgibbon</span>
            </button>

            <nav className="desktop-nav" aria-label="Primary">
              {NAV_LINKS.map((l) => (
                <button
                  key={l.href}
                  className={`nav-btn${active === l.href.slice(1) ? " active" : ""}`}
                  onClick={() => nav(l.href)}
                >
                  {l.label}
                </button>
              ))}
            </nav>

            <div className="header-right">
              <button className="theme-btn" onClick={toggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}>
                {theme === "dark" ? <IconSun /> : <IconMoon />}
              </button>
              <a className="header-social" href="https://github.com/seanfitz121" target="_blank" rel="noreferrer" aria-label="GitHub">
                <IconGithub />
              </a>
              <a className="header-social" href="https://www.linkedin.com/in/sean-fitzgibbon-96188721b/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <IconLinkedIn />
              </a>
              <button className="header-cta" onClick={() => nav("#contact")}>
                Get in touch
              </button>
            </div>

            <button
              className="menu-toggle"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
            >
              {menuOpen ? <IconClose /> : <IconMenu />}
            </button>
          </div>

          <div className={`mobile-menu${menuOpen ? " open" : ""}`} id="mobile-nav">
            {NAV_LINKS.map((l) => (
              <button key={l.href} className="mobile-nav-btn" onClick={() => nav(l.href)}>
                {l.label}
              </button>
            ))}
            <button className="mobile-theme-btn" onClick={toggleTheme}>
              {theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            </button>
            <a className="mobile-cta" href="https://www.linkedin.com/in/sean-fitzgibbon-96188721b/" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </header>

        <main id="main">

          {/* ── Hero ── */}
          <section id="home" className="hero-section">
            <div className="container">
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="hero-badge">
                  <span className="hero-badge-dot" aria-hidden="true" />
                  Full-stack developer · Open to opportunities
                </div>

                <h1 className="hero-title">
                  Hello, I&apos;m<br />
                  <span className="accent">Sean.</span>
                </h1>

                <p className="hero-sub">
                  I build and support web software across enterprise IT and product development - from Tier 1 application support to shipping full-stack products.
                </p>

                <div className="hero-actions">
                  <button className="btn-primary" onClick={() => nav("#projects")}>
                    View projects <IconArrow />
                  </button>
                  <button className="btn-secondary" onClick={() => nav("#contact")}>
                    Contact me
                  </button>
                </div>

                <div className="hero-stats">
                  {HIGHLIGHTS.map((h) => (
                    <div key={h.label} className="hero-stat">
                      <strong>{h.value}</strong>
                      <span>{h.label}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </section>

          {/* ── Experience ── */}
          <section id="experience" className="section">
            <div className="container">
              <Reveal>
                <SectionHeading
                  label="Experience"
                  title="Work history"
                  sub="Roles focused on enterprise application support, software development, and automation."
                />
              </Reveal>
              <div className="experience-list">
                {EXPERIENCE.map((item, i) => (
                  <Reveal key={item.title} delay={i * 80}>
                    <article className="glass-card exp-card">
                      <div className="exp-meta">
                        <span className="exp-badge">{item.type}</span>
                        <span className="exp-dates">{item.dates}</span>
                      </div>
                      <h3 className="exp-title">{item.title}</h3>
                      <p className="exp-company">
                        <strong>{item.company}</strong> &mdash; {item.unit}
                      </p>
                      <ul className="exp-list">
                        {item.responsibilities.map((r) => <li key={r}>{r}</li>)}
                      </ul>
                      <div className="tag-row">
                        {item.tech.map((t) => <span key={t} className="tag">{t}</span>)}
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* ── Projects ── */}
          <section id="projects" className="section">
            <div className="container">
              <Reveal>
                <SectionHeading
                  label="Projects"
                  title="What I've built"
                  sub="Examples of products and client demos I have shipped."
                />
              </Reveal>
              <div className="projects-grid">
                {PROJECTS.map((p, i) => (
                  <Reveal key={p.name} delay={i * 90} style={{ display: "contents" }}>
                    <article className="glass-card project-card">
                      <div className="project-img-wrap">
                        <img src={p.image} alt={`${p.name} preview`} className="project-img" loading="lazy" />
                      </div>
                      <div className="project-body">
                        <p className="project-cat">{p.category}</p>
                        <h3 className="project-name">{p.name}</h3>
                        <p className="project-desc">{p.description}</p>
                        <div className="tag-row">
                          {p.tech.map((t) => <span key={t} className="tag">{t}</span>)}
                        </div>
                        <div className="project-links">
                          <a href={p.demo} target="_blank" rel="noreferrer" className="project-link project-link-primary">
                            Live demo <IconExternalLink />
                          </a>
                          <a href={p.github} target="_blank" rel="noreferrer" className="project-link">
                            GitHub <IconExternalLink />
                          </a>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* ── About ── */}
          <section id="about" className="section">
            <div className="container">
              <Reveal>
                <SectionHeading
                  label="About"
                  title="Who I am"
                  sub="The kind of work I do and where I am currently improving."
                />
              </Reveal>
              <div className="about-body">
                <div>
                  <div className="about-text">
                    <p>
                      I&apos;m currently focused on improving <strong>cloud deployment skills</strong>, full-stack architecture, and AI-assisted features in web products.
                    </p>
                    <p>
                      I&apos;m looking to work in teams where I can contribute across <strong>frontend, backend, and production delivery</strong>.
                    </p>
                  </div>
                  <div className="principles-list">
                    {PRINCIPLES.map((item, i) => (
                      <Reveal key={item.title} delay={i * 80}>
                        <article className="glass-card principle-card">
                          <p className="principle-num">0{i + 1}</p>
                          <h3 className="principle-title">{item.title}</h3>
                          <p className="principle-text">{item.text}</p>
                        </article>
                      </Reveal>
                    ))}
                  </div>
                </div>

                <Reveal delay={120}>
                  <div className="glass-card skills-panel">
                    <h3 className="skills-panel-title">Skill architecture</h3>
                    <p className="skills-panel-sub">Technical mix across frontend, backend, and enterprise tooling.</p>
                    {Object.entries(skillGroups).map(([group, items]) => (
                      <div key={group} className="skill-group">
                        <p className="skill-group-label">{group}</p>
                        <div className="tag-row">
                          {items.map((item) => <span key={item} className="tag">{item}</span>)}
                        </div>
                      </div>
                    ))}
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          {/* ── Qualifications ── */}
          <section id="qualifications" className="section">
            <div className="container">
              <Reveal>
                <SectionHeading
                  label="Qualifications"
                  title="Education & credentials"
                  sub="Degree, current role, and areas of ongoing learning."
                />
              </Reveal>
              <div className="qual-grid">
                {QUALIFICATIONS.map((item, i) => (
                  <Reveal key={item.title} delay={i * 80} style={{ display: "contents" }}>
                    <article className="glass-card qual-card">
                      <p className="qual-type">{item.type}</p>
                      <h3 className="qual-title">{item.title}</h3>
                      <p className="qual-inst">{item.institution}</p>
                      <p className="qual-dates">{item.dates}</p>
                      <ul className="qual-points">
                        {item.detail.split("|").map((pt) => pt.trim()).filter(Boolean).map((pt) => (
                          <li key={pt}>
                            <span className="qual-check">✓</span>
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* ── Contact ── */}
          <section id="contact" className="section">
            <div className="container">
              <Reveal>
                <SectionHeading
                  label="Contact"
                  title="Get in touch"
                  sub="Open to discussing roles, projects, or collaboration. Feel free to reach out."
                />
              </Reveal>
              <Reveal delay={100}>
                <div className="glass-card" style={{ overflow: "hidden" }}>
                  <div className="contact-top">
                    <button className="contact-card" onClick={copyEmail}>
                      <div className="contact-icon"><IconMail /></div>
                      <div>
                        <p className="contact-label">Email</p>
                        <span className="contact-value">fitzgibbonsean2@gmail.com</span>
                        <span className="contact-hint">{copied ? "Copied!" : "Click to copy"}</span>
                      </div>
                    </button>
                    <a className="contact-card" href="https://www.linkedin.com/in/sean-fitzgibbon-96188721b/" target="_blank" rel="noreferrer">
                      <div className="contact-icon"><IconLinkedIn /></div>
                      <div>
                        <p className="contact-label">LinkedIn</p>
                        <span className="contact-value">sean-fitzgibbon</span>
                        <span className="contact-hint">Open profile</span>
                      </div>
                    </a>
                    <a className="contact-card" href="https://github.com/seanfitz121" target="_blank" rel="noreferrer">
                      <div className="contact-icon"><IconGithub /></div>
                      <div>
                        <p className="contact-label">GitHub</p>
                        <span className="contact-value">seanfitz121</span>
                        <span className="contact-hint">View repositories</span>
                      </div>
                    </a>
                  </div>
                  <div className="contact-bottom">
                    <div className="contact-card" style={{ cursor: "default" }}>
                      <div className="contact-icon"><IconLocation /></div>
                      <div>
                        <p className="contact-label">Location</p>
                        <span className="contact-value">Limerick, Ireland</span>
                        <span className="contact-hint">Available remotely</span>
                      </div>
                    </div>
                    <a className="contact-card" href="tel:+353858416639">
                      <div className="contact-icon"><IconPhone /></div>
                      <div>
                        <p className="contact-label">Phone</p>
                        <span className="contact-value">+353 85 841 6639</span>
                        <span className="contact-hint">Call or WhatsApp</span>
                      </div>
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>
          </section>

        </main>

        <footer className="site-footer">
          <div className="container footer-inner">
            <p>© 2026 Sean Fitzgibbon</p>
            <div className="footer-links">
              <a href="https://github.com/seanfitz121" target="_blank" rel="noreferrer">GitHub</a>
              <a href="https://www.linkedin.com/in/sean-fitzgibbon-96188721b/" target="_blank" rel="noreferrer">LinkedIn</a>
            </div>
          </div>
        </footer>

      </div>
    </>
  );
}
