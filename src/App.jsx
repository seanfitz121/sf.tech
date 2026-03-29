
import { useEffect, useRef, useState } from "react";
import "./app.css";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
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
    unit: "Graduate - Enterprise Services Unit",
    dates: "Sep 2024 - Present",
    type: "Full-time",
    responsibilities: [
      "Providing technical expertise for complex support issues across Tier 1 critical applications.",
      "Executing daily checks and preventative maintenance to keep systems operational and secure.",
      "Triaging requests, monitoring team workflows, and assigning tickets with urgency.",
      "Troubleshooting application performance issues and performing root cause analysis.",
      "Logging activity in MSM and supporting change management through CAB processes.",
    ],
    tech: ["Enterprise IT", "Change Management", "Incident Management", "MSM", "Root Cause Analysis", "Python", "SQL", "Powershell"],
  },
  {
    title: "Software Developer",
    company: "Z12 Performance",
    unit: "Freelance",
    dates: "Sep 2022 - May 2023",
    type: "Freelance",
    responsibilities: [
      "Designed and developed web software tailored to client requirements.",
      "Built and maintained performant frontend and backend systems.",
      "Worked directly with stakeholders to translate ideas into working products.",
    ],
    tech: ["Web Development", "React", "JavaScript", "Python", "SQL", "Powershell", ],
  },
  {
    title: "Software Automation Engineering Intern",
    company: "Johnson & Johnson Vision Care",
    unit: "Engineering",
    dates: "May 2021 - Jan 2022",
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
    description:
      "A full-stack personal site used to show my approach to frontend, backend, and deployment.",
    tech: ["React", "FastAPI", "Python", "Tailwind CSS"],
    category: "Full Stack",
    demo: "https://www.sfweb.ie/",
    github: "https://github.com/seanfitz121",
    image: "/media/sfweb.png",
  },
  {
    name: "PlateProgress",
    description:
      "A fitness tracking app for logging plate progressions, personal bests, and training history.",
    tech: ["React", "JavaScript", "NoSQL", "Tailwind CSS"],
    category: "Full Stack",
    demo: "https://www.plateprogress.com/",
    github: "https://github.com/seanfitz121",
    image: "/media/plateprogress.jpg",
  },
  {
    name: "Apex Gym",
    description: "Frontend static site for a local gym, designed to convert visitors with clear information architecture, compelling visuals, and a focus on user experience.",
    tech: ["Next.js", "TailwindCSS", "ShadCN"],
    category: "Frontend",
    demo: "https://apex-gym-flame.vercel.app/",
    github: "https://github.com/seanfitz121",
    image: "/media/apexgym.png",
  },
  {
    name: "Hireloom",
    description: "AI-powered CV/Resume tailoring and job application platform that streamlines the job search process with personalized document generation and application tracking.",
    tech: ["Next.js", "Auth", "OpenRouter API", "Stripe", "PostgreSQL"],
    category: "AI / GenAI",
    demo: "https://hireloom.app",
    github: "https://github.com/seanfitz121",
    image: "/media/hireloom.png",
  },
  {
    name: "Swift Plumbing Demo",
    description:
      "A responsive local-business site focused on clear services, contact flow, and mobile usability.",
    tech: ["React", "JavaScript", "HTML/CSS", "Tailwind CSS"],
    category: "Frontend",
    demo: "https://swiftplumbing.replit.app/",
    github: "https://github.com/seanfitz121",
    image: "/media/plumber.png",
  },
];

const QUALIFICATIONS = [
  {
    type: "Degree",
    title: "BSc in Computer Systems",
    institution: "University of Limerick",
    dates: "2019 - 2023",
    detail: "First Class Honours (1:1) | QCA 3.43",
  },
  {
    type: "Current Role",
    title: "IT Graduate Programme",
    institution: "ESB Networks",
    dates: "2023 - Present",
    detail: "Enterprise IT | Tier 1 Applications | Change and Incident Management",
  },
  {
    type: "Experience",
    title: "Software Automation Engineering",
    institution: "Johnson & Johnson Vision Care",
    dates: "2021 - 2022",
    detail: "Regulated Engineering Environment | Python Automation | Cross-Functional Teams",
  },
  {
    type: "Ongoing Learning",
    title: "Cloud and Modern Web Development",
    institution: "Self-directed",
    dates: "2024 - Present",
    detail: "FastAPI | AI Integrations | Cloud Deployment and Production-Grade Full-Stack Systems",
  },
];

const HIGHLIGHTS = [
  { value: "3+", label: "Years in enterprise and product environments" },
  { value: "5", label: "Live portfolio projects across product and service work" },
  { value: "1:1", label: "First Class Honours in Computer Science" },
];

const PRINCIPLES = [
  {
    title: "Enterprise support",
    text: "Experience supporting critical applications with structured troubleshooting and change processes.",
  },
  {
    title: "Product delivery",
    text: "I build and ship full-stack web products with practical architecture and maintainable code.",
  },
  {
    title: "Current focus",
    text: "Cloud deployment, API integrations, and AI-enabled product features.",
  },
];

function useScrollSpy(ids) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY + 160;
      let nextActive = ids[0];

      ids.forEach((id) => {
        const element = document.getElementById(id);
        if (element && element.offsetTop <= scrollY) {
          nextActive = id;
        }
      });

      setActive(nextActive);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [ids]);

  return active;
}

function useInView(ref, threshold = 0.2) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [ref, threshold]);

  return visible;
}

function Reveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const visible = useInView(ref);

  return (
    <div
      ref={ref}
      className={`${className} reveal ${visible ? "reveal-visible" : ""}`.trim()}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function IconArrow() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 7l6 5-6 5" />
    </svg>
  );
}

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
function AppShell({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const active = useScrollSpy(NAV_LINKS.map((item) => item.href.slice(1)));

  useEffect(() => {
    document.body.classList.add("portfolio-body");
    return () => document.body.classList.remove("portfolio-body");
  }, []);

  useEffect(() => {
    const closeMenu = () => setMenuOpen(false);
    window.addEventListener("resize", closeMenu);
    return () => window.removeEventListener("resize", closeMenu);
  }, []);

  const handleNavigate = (href) => {
    setMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("fitzgibbonsean2@gmail.com");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const skillGroups = SKILLS.reduce((groups, skill) => {
    groups[skill.category] = groups[skill.category] || [];
    groups[skill.category].push(skill.name);
    return groups;
  }, {});

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <div className="ambient ambient-a" aria-hidden="true" />
      <div className="ambient ambient-b" aria-hidden="true" />
      <div className="grid-glow" aria-hidden="true" />

      <header className="site-header">
        <div className="nav-wrap">
          <button className="brand" onClick={() => handleNavigate("#home")} aria-label="Go to top of page">
            <span className="brand-copy">
              <strong>Sean Fitzgibbon</strong>
              <span>Portfolio</span>
            </span>
          </button>

          <div className="header-panel">
            <nav className="desktop-nav" aria-label="Primary">
              {NAV_LINKS.map((item) => {
                const sectionId = item.href.slice(1);
                return (
                  <button
                    key={item.href}
                    className={active === sectionId ? "nav-link nav-link-active" : "nav-link"}
                    onClick={() => handleNavigate(item.href)}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            <div className="header-actions">
              <button
                className={theme === "dark" ? "theme-button theme-button-dark" : "theme-button theme-button-light"}
                onClick={onToggleTheme}
                aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              >
                <span className="theme-toggle-track" aria-hidden="true">
                  <span className="theme-toggle-icon theme-toggle-sun">
                    <IconSun />
                  </span>
                  <span className="theme-toggle-icon theme-toggle-moon">
                    <IconMoon />
                  </span>
                  <span className="theme-toggle-thumb" />
                </span>
                <span className="sr-only">{theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}</span>
              </button>
              <div className="header-divider" aria-hidden="true" />
              <a
                className="social-button linkedin-button"
                href="https://www.linkedin.com/in/sean-fitzgibbon-96188721b/"
                target="_blank"
                rel="noreferrer"
                aria-label="Open LinkedIn profile"
              >
                <IconLinkedIn />
                <span className="social-label">LinkedIn</span>
              </a>
              <a
                className="social-button github-button"
                href="https://github.com/seanfitz121"
                target="_blank"
                rel="noreferrer"
                aria-label="Open GitHub profile"
              >
                <IconGithub />
                <span className="sr-only">GitHub</span>
              </a>
            </div>
          </div>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen((value) => !value)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          >
            {menuOpen ? <IconClose /> : <IconMenu />}
          </button>
        </div>

        <div id="mobile-nav" className={menuOpen ? "mobile-panel mobile-panel-open" : "mobile-panel"}>
          <nav aria-label="Mobile">
            {NAV_LINKS.map((item) => (
              <button key={item.href} className="mobile-link" onClick={() => handleNavigate(item.href)}>
                {item.label}
              </button>
            ))}
            <button className="mobile-link theme-mobile" onClick={onToggleTheme}>
              Switch to {theme === "dark" ? "light" : "dark"} mode
            </button>
            <a className="mobile-cta" href="https://www.linkedin.com/in/sean-fitzgibbon-96188721b/" target="_blank" rel="noreferrer">
              View LinkedIn
            </a>
            <a className="mobile-cta" href="https://github.com/seanfitz121" target="_blank" rel="noreferrer">
              View GitHub
            </a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section id="home" className="hero section">
          <div className="container hero-grid">
            <Reveal className="hero-copy">
              <div className="hero-intro">
                <p className="hero-kicker">Full-stack developer</p>
                <p className="hero-note">Enterprise support, product delivery, and modern web systems</p>
              </div>
              <h1>
                Hello, I&apos;m <span>Sean</span>.
              </h1>
              <p className="hero-summary">
                I build and support web software across enterprise IT and product development.
              </p>
              <div className="hero-stats-tile" aria-label="Quick experience highlights">
                <ul className="hero-stats">
                  {HIGHLIGHTS.map((item) => (
                    <li key={item.label} className="hero-stat-item">
                      <strong>{item.value}</strong>
                      <span>{item.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="hero-actions">
                <button className="primary-button" onClick={() => handleNavigate("#projects")}>
                  View projects
                  <IconArrow />
                </button>
                <button className="secondary-button" onClick={() => handleNavigate("#contact")}>
                  Contact me
                </button>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="experience" className="section">
          <div className="container">
            <Reveal>
              <SectionHeading
                tag="Experience"
                title="Experience"
                text="Roles focused on enterprise application support, software development, and automation."
              />
            </Reveal>

            <div className="timeline">
              {EXPERIENCE.map((item, index) => (
                <Reveal key={item.title} delay={index * 90}>
                  <article className="timeline-card">
                    <div className="timeline-meta">
                      <span>{item.type}</span>
                      <span>{item.dates}</span>
                    </div>
                    <h3>{item.title}</h3>
                    <p className="timeline-company">
                      {item.company} <span>{item.unit}</span>
                    </p>
                    <ul className="timeline-list">
                      {item.responsibilities.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    <div className="tag-row">
                      {item.tech.map((tag) => (
                        <span key={tag} className="tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="section section-emphasis">
          <div className="container">
            <Reveal>
              <SectionHeading
                tag="Projects"
                title="Projects"
                text="Examples of products and client demos I have built."
              />
            </Reveal>

            <div className="projects-grid">
              {PROJECTS.map((project, index) => (
                <Reveal key={project.name} delay={index * 110}>
                  <article className="project-card">
                    <div className="project-media">
                      <img src={project.image} alt={`${project.name} project preview`} loading="lazy" />
                    </div>
                    <div className="project-body">
                      <div className="project-head">
                        <div>
                          <p className="mini-label">{project.category}</p>
                          <h3>{project.name}</h3>
                        </div>
                        <a href={project.demo} target="_blank" rel="noreferrer" className="icon-link" aria-label={`Open ${project.name} demo`}>
                          <IconArrow />
                        </a>
                      </div>
                      <p>{project.description}</p>
                      <div className="tag-row">
                        {project.tech.map((tag) => (
                          <span key={tag} className="tag">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="project-actions">
                        <a href={project.demo} target="_blank" rel="noreferrer" className="inline-link">
                          Live demo
                        </a>
                        <a href={project.github} target="_blank" rel="noreferrer" className="inline-link subtle-link">
                          Source profile
                        </a>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
        <section id="about" className="section">
          <div className="container about-grid">
            <Reveal>
              <SectionHeading
                tag="About"
                title="About"
                text="Here is the kind of work I do and where I am currently improving."
              />
            </Reveal>

            <Reveal delay={120} className="about-copy">
              <p>
                I am currently focused on improving cloud deployment skills, full-stack architecture, and AI-assisted features in web products.
              </p>
              <p>
                I am looking to work in teams where I can contribute across frontend, backend, and production delivery.
              </p>
            </Reveal>

            <div className="principles-grid">
              {PRINCIPLES.map((item, index) => (
                <Reveal key={item.title} delay={index * 100}>
                  <article className="principle-card">
                    <p className="mini-label">0{index + 1}</p>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>

            <Reveal className="skills-panel">
              <div className="skills-header">
                <p className="mini-label">Technical mix</p>
                <h3>Skill architecture</h3>
              </div>
              <div className="skill-groups">
                {Object.entries(skillGroups).map(([group, items]) => (
                  <div key={group} className="skill-group">
                    <strong>{group}</strong>
                    <div className="tag-row">
                      {items.map((item) => (
                        <span key={item} className="tag">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <section id="qualifications" className="section section-emphasis">
          <div className="container">
            <Reveal>
              <SectionHeading
                tag="Qualifications"
                title="Qualifications"
                text="Education, current role, and areas of ongoing learning."
              />
            </Reveal>

            <div className="qualification-grid">
              {QUALIFICATIONS.map((item, index) => (
                <Reveal key={item.title} delay={index * 90}>
                  <article className="qualification-card">
                    <p className="mini-label">{item.type}</p>
                    <div className="qualification-head">
                      <h3>{item.title}</h3>
                      <strong>{item.institution}</strong>
                      <span className="qualification-dates">{item.dates}</span>
                    </div>
                    <ul className="qualification-list">
                      {(item.detail.includes("|") ? item.detail.split("|") : item.detail.split(","))
                        .map((part) => part.trim())
                        .filter(Boolean)
                        .map((point) => (
                          <li key={point}>
                            <span className="qualification-check" aria-hidden="true">
                              ✓
                            </span>
                            <span>{point}</span>
                          </li>
                        ))}
                    </ul>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section">
          <div className="container">
            <Reveal>
              <SectionHeading
                tag="Contact"
                title="Contact"
                text="If you want to discuss roles, projects, or collaboration, feel free to reach out."
              />
            </Reveal>

            <Reveal delay={120}>
              <div className="contact-panel">
                <div className="contact-grid">
                  <button className="contact-card" onClick={copyEmail}>
                    <div className="contact-icon">
                      <IconMail />
                    </div>
                    <div>
                      <p className="mini-label">Email</p>
                      <strong>fitzgibbonsean2@gmail.com</strong>
                      <span>{copied ? "Copied to clipboard" : "Tap or click to copy"}</span>
                    </div>
                  </button>

                  <a className="contact-card" href="https://www.linkedin.com/in/sean-fitzgibbon-96188721b/" target="_blank" rel="noreferrer">
                    <div className="contact-icon">
                      <IconLinkedIn />
                    </div>
                    <div>
                      <p className="mini-label">LinkedIn</p>
                      <strong>sean-fitzgibbon</strong>
                      <span>Open profile</span>
                    </div>
                  </a>

                  <a className="contact-card" href="https://github.com/seanfitz121" target="_blank" rel="noreferrer">
                    <div className="contact-icon">
                      <IconGithub />
                    </div>
                    <div>
                      <p className="mini-label">GitHub</p>
                      <strong>github.com/seanfitz121</strong>
                      <span>View repositories</span>
                    </div>
                  </a>
                </div>

                <div className="contact-footer">
                  <span>Limerick, Ireland</span>
                  <span>+353 85 841 6639</span>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p>Copyright 2026 Sean Fitzgibbon</p>
          <div className="footer-links">
            <a href="https://github.com/seanfitz121" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/sean-fitzgibbon-96188721b/" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function SectionHeading({ tag, title, text }) {
  return (
    <div className="section-heading">
      <p className="section-tag">{tag}</p>
      <h2>{title}</h2>
      <p className="section-text">{text}</p>
    </div>
  );
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "dark";
    const saved = window.localStorage.getItem("theme");
    if (saved === "dark" || saved === "light") return saved;
    return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    window.localStorage.setItem("theme", theme);
  }, [theme]);

  return <AppShell theme={theme} onToggleTheme={() => setTheme((value) => (value === "dark" ? "light" : "dark"))} />;
}
