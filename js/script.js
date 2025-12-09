/* global React, ReactDOM */
"use strict";

const { useState, useEffect } = React;

/* -----------------------------------------------------------
   HELPERS
----------------------------------------------------------- */

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.pageYOffset - 72;
  window.scrollTo({ top, behavior: "smooth" });
}

function getInitialTheme() {
  if (typeof window === "undefined") return "dark";
  const stored = localStorage.getItem("theme");
  if (stored === "light" || stored === "dark") return stored;

  const prefersDark =
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;

  return prefersDark ? "dark" : "light";
}

/* -----------------------------------------------------------
   DATA
----------------------------------------------------------- */

const PROJECTS = [
  {
    id: 1,
    title: "GameVerse Portfolio",
    category: "featured",
    description:
      "This portfolio itself—cinematic hero section, polished UI, responsive design, all React-powered.",
    tech: ["React", "CSS", "Responsive Layout", "UI Design"],
    role: "Designer & Developer",
    links: {
      demo: "#home",
      code: "https://github.com/your-username/assignment-4",
    },
  },
  {
    id: 2,
    title: "Matchmaking Analytics Dashboard",
    category: "web app",
    description:
      "Skill ratings, heatmaps, win% charts. Built for competitive gaming insights.",
    tech: ["React", "Chart.js", "TypeScript"],
    role: "Frontend Developer",
    links: { demo: "#projects", code: "#" },
  },
  {
    id: 3,
    title: "Clan Hub Landing Page",
    category: "landing page",
    description:
      "Destiny-style cinematic landing page with GSAP animations and CTA design.",
    tech: ["HTML", "CSS", "GSAP"],
    role: "UI Designer",
    links: { demo: "#projects", code: "#" },
  },
  {
    id: 4,
    title: "Coach Booking Microservice",
    category: "web app",
    description:
      "Dota 2 coaching booking MVP: schedule sessions, view coaches, leave reviews.",
    tech: ["React", "Node Mock API"],
    role: "Full-Stack Prototype",
    links: { demo: "#projects", code: "#" },
  },
];

const GAMES = [
  {
    id: 1,
    name: "Assassin's Creed (Ezio)",
    image: "assets/images/banner-image.jpg",
    role: "Story / Worldbuilding fan",
    flavour: "Narrative and stealth inspire my UI approach.",
    tag: "Story-first",
  },
  {
    id: 2,
    name: "Dota 2",
    image: "assets/images/categories-02.jpg",
    role: "Support / Offlane",
    flavour: "Complex systems → better design thinking.",
    tag: "Strategy",
  },
  {
    id: 3,
    name: "PUBG",
    image: "assets/images/top-game-02.jpg",
    role: "Tactical Squadmate",
    flavour: "Awareness + teamwork = great UX instincts.",
    tag: "Tactics",
  },
  {
    id: 4,
    name: "Lost Ark",
    image: "assets/images/top-game-05.jpg",
    role: "ARPG Enjoyer",
    flavour: "Combat feel influences my motion & interaction design.",
    tag: "MMO",
  },
  {
    id: 5,
    name: "Destiny 2",
    image: "assets/images/top-game-06.jpg",
    role: "FPS/PVE",
    flavour: "The best blend of audio, UX, and flow.",
    tag: "Co-op",
  },
];

const SKILLS = [
  { name: "React & Hooks", level: "Advanced" },
  { name: "Semantic HTML", level: "Advanced" },
  { name: "Responsive CSS", level: "Advanced" },
  { name: "JavaScript (ES6+)", level: "Intermediate" },
  { name: "Git & GitHub", level: "Intermediate" },
  { name: "UI/UX Design", level: "Intermediate" },
];

const EXPERIENCE = [
  {
    id: 1,
    title: "SWE student KFUPM",
    org: "Personal Projects",
    time: "2021 – Present",
    desc: "Focused on responsive design, UI polish, and React apps.",
  },
  {
    id: 2,
    title: "Team Project – Stats Site",
    org: "Coursework",
    time: "2024",
    desc: "Built a multiplayer stats dashboard using modern web tools.",
  },
  {
    id: 3,
    title: "Community Moderator",
    org: "Gaming Guild",
    time: "2023 – Present",
    desc: "Managed events and structured communication for online communities.",
  },
];

/* -----------------------------------------------------------
   HOOKS
----------------------------------------------------------- */

function useScrollSpy(ids) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    function handle() {
      let current = ids[0];
      const offset = 100;

      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;

        if (el.getBoundingClientRect().top - offset <= 0) {
          current = id;
        }
      }
      setActive(current);
    }

    handle();
    window.addEventListener("scroll", handle);
    return () => window.removeEventListener("scroll", handle);
  }, []);

  return active;
}

function useRevealOnScroll() {
  useEffect(() => {
    const items = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("reveal--visible");
            observer.unobserve(e.target);
          }
        }),
      { threshold: 0.15 }
    );

    items.forEach((i) => observer.observe(i));
    return () => observer.disconnect();
  }, []);
}

/* -----------------------------------------------------------
   COMPONENTS
----------------------------------------------------------- */

function Navbar({ theme, toggleTheme, activeSection }) {
  const [open, setOpen] = useState(false);

  const items = [
    "home",
    "about",
    "projects",
    "games",
    "experience",
    "contact",
  ];

  return (
    <header className="nav">
      <div className="nav__inner">
        <div className="nav__brand" onClick={() => scrollToSection("home")}>
          <div className="nav__logo">GV</div>
          <div className="nav__title">
            <span className="nav__title-main">GameVerse</span>
            <span className="nav__title-sub">Portfolio</span>
          </div>
        </div>

        {/* Desktop Links */}
        <nav className="nav__links">
          {items.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className={
                "nav__link " + (activeSection === id ? "nav__link--active" : "")
              }
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(id);
              }}
            >
              {id.charAt(0).toUpperCase() + id.slice(1)}
            </a>
          ))}
        </nav>

        <div className="nav__right">
          <button className="theme-toggle" onClick={toggleTheme}>
            <div className="theme-toggle__thumb">
              {theme === "dark" ? "☾" : "☀"}
            </div>
            <span>{theme === "dark" ? "Dark" : "Light"}</span>
          </button>

          {/* Mobile menu button */}
          <button className="nav__menu-btn" onClick={() => setOpen(!open)}>
            <span />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="nav__links nav__links--mobile">
          {items.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className={
                "nav__link " + (activeSection === id ? "nav__link--active" : "")
              }
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(id);
                setOpen(false);
              }}
            >
              {id.charAt(0).toUpperCase() + id.slice(1)}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="section">
      <div className="hero reveal">
        <div>
          <div className="hero__badge-row">
            <span className="chip">Web Developer</span>
            <span className="chip chip--soft">🎮 Game-inspired UI</span>
          </div>

          <h1 className="hero__title">
            Crafting <span>playful, polished</span> web experiences.
          </h1>

          <p className="hero__subtitle">
            I build smooth, responsive, game-inspired web interfaces using
            modern front-end tools.
          </p>

          <div className="hero__meta">
            <div className="hero__stat">
              <strong>10+</strong> completed projects
            </div>
            <div className="hero__stat">
              <strong>Responsive</strong> across devices
            </div>
          </div>

          <div className="hero__actions">
            <button
              className="btn btn--primary"
              onClick={() => scrollToSection("projects")}
            >
              View Projects ⬇
            </button>
            <button
              className="btn btn--ghost"
              onClick={() => scrollToSection("contact")}
            >
              Contact Me ✉
            </button>
          </div>
        </div>

        {/* Hero card */}
        <div className="hero__visual">
          <div className="hero__card">
            <div className="hero__image" />
            <div className="hero__glow" />

            <div className="hero__hud">
              <div className="hero__hud-meta">
                <span>React Portfolio</span>
                <span>Ping: 45ms</span>
              </div>

              <div className="hero__hud-bottom">
                <div className="hero__hud-progress">
                  <span />
                </div>
                <span className="tag">Player 1: You</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section">
      <header className="section__header reveal">
        <div>
          <p className="section__eyebrow">About</p>
          <h2 className="section__title">Who I am as a creator</h2>
        </div>
        <p className="section__subtitle">
          I blend gaming inspiration with modern web development to produce
          clean interfaces and enjoyable user flows.
        </p>
      </header>

      <div className="about-grid">
        <article className="about__card reveal">
          <p className="about__text">
            I treat each project like a level: structure the world, design the
            moment-to-moment interaction, and polish until it feels satisfying.
          </p>

          <div className="about__highlights">
            <div className="about__pill">
              🎯 Focus on accessibility & responsiveness.
            </div>
            <div className="about__pill">
              🎨 UI inspired by menus, HUDs, and gaming interfaces.
            </div>
            <div className="about__pill">
              🤝 Comfortable using Git & GitHub for collaboration.
            </div>
            <div className="about__pill">
              📚 Always learning: TypeScript, design systems, motion.
            </div>
          </div>
        </article>

        <article className="skills__card reveal">
          <h3>Tech & Tools</h3>
          <div className="skills__grid">
            {SKILLS.map((s) => (
              <div key={s.name} className="skill-pill">
                <span>{s.name}</span>
                <span>{s.level}</span>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}

function Projects() {
  const [filter, setFilter] = useState("all");

  const filtered =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  const categories = ["all", "featured", "web app", "landing page"];

  return (
    <section id="projects" className="section">
      <header className="section__header reveal">
        <div>
          <p className="section__eyebrow">Projects</p>
          <h2 className="section__title">Things I’ve built</h2>
        </div>

        <div className="project-filters">
          {categories.map((c) => (
            <button
              key={c}
              className={filter === c ? "is-active" : ""}
              onClick={() => setFilter(c)}
            >
              {c}
            </button>
          ))}
        </div>
      </header>

      <div className="projects-grid reveal">
        {filtered.map((p) => (
          <div key={p.id} className="project-card">
            <div className="project-card__header">
              <h3 className="project-card__title">{p.title}</h3>
            </div>

            <p className="project-card__desc">{p.description}</p>

            <div className="project-card__tags">
              {p.tech.map((t) => (
                <span key={t} className="chip chip--soft">
                  {t}
                </span>
              ))}
            </div>

            <div className="project-card__footer">
              <span className="tag">{p.role}</span>
              <div className="project-card__links">
                <a href={p.links.demo} className="project-card__link">
                  Demo →
                </a>
                <a href={p.links.code} className="project-card__link">
                  Code →
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function GameModal({ game, onClose }) {
  if (!game) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal__image">
          <img src={game.image} alt={game.name} />
        </div>

        <div className="modal__body">
          <div className="modal__title-row">
            <h3 className="modal__title">{game.name}</h3>
            <button className="modal__close" onClick={onClose}>
              ✕
            </button>
          </div>

          <p className="modal__text">{game.flavour}</p>

          <div className="modal__chips">
            <span className="chip">{game.role}</span>
            <span className="chip chip--soft">{game.tag}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function Games() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="games" className="section">
      <header className="section__header reveal">
        <div>
          <p className="section__eyebrow">Games</p>
          <h2 className="section__title">Worlds that inspire me</h2>
        </div>
        <p className="section__subtitle">
          These games shaped my design instincts—flow, clarity, strategy,
          interaction.
        </p>
      </header>

      <div className="games-grid reveal">
        {GAMES.map((g) => (
          <div
            key={g.id}
            className="game-card"
            onClick={() => setSelected(g)}
          >
            <div className="game-card__image">
              <img src={g.image} alt={g.name} />
            </div>
            <div className="game-card__overlay" />
            <div className="game-card__body">
              <span className="game-card__title">{g.name}</span>
              <span className="game-card__meta">{g.role}</span>
              <span className="game-card__tag chip chip--soft">{g.tag}</span>
            </div>
          </div>
        ))}
      </div>

      <GameModal game={selected} onClose={() => setSelected(null)} />
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section">
      <header className="section__header reveal">
        <div>
          <p className="section__eyebrow">Experience</p>
          <h2 className="section__title">My journey so far</h2>
        </div>
      </header>

      <div className="timeline reveal">
        {EXPERIENCE.map((x) => (
          <div key={x.id} className="timeline-item">
            <div className="timeline-item__dot" />
            <h3 className="timeline-item__title">{x.title}</h3>
            <p className="timeline-item__meta">
              {x.org} • {x.time}
            </p>
            <p className="timeline-item__desc">{x.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setStatus("");
  }

  function submit(e) {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      setStatus("Please fill in all fields.");
      return;
    }

    setStatus("Message sent successfully!");
    setForm({ name: "", email: "", message: "" });
  }

  return (
    <section id="contact" className="section">
      <header className="section__header reveal">
        <div>
          <p className="section__eyebrow">Contact</p>
          <h2 className="section__title">Let’s work together</h2>
        </div>
        <p className="section__subtitle">
          Whether you have a project or just want to say hi—send a message.
        </p>
      </header>

      <div className="contact-grid reveal">
        <article className="contact-panel">
          <p className="contact-panel__text">
            I’m always open to collaboration, feedback, or interesting ideas.
          </p>

          <div className="contact-highlight">
            <span>
              📧 <strong>Email:</strong> jj@email.com
            </span>
            <span>
              🌍 <strong>Based in:</strong> Khobar
            </span>
          </div>
        </article>

        <form className="form" onSubmit={submit}>
          <div className="form__field">
            <label>Your Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Magid"
            />
          </div>

          <div className="form__field">
            <label>Email</label>
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="jj@gmail.com"
            />
          </div>

          <div className="form__field">
            <label>Message</label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Tell me about your project..."
            />
          </div>

          <button className="btn btn--primary" type="submit">
            Send Message →
          </button>

          {status && (
            <p className={status.includes("success") ? "form__success" : "form__error"}>
              {status}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

/* Back to top button */
function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function handle() {
      setVisible(window.scrollY > 300);
    }
    window.addEventListener("scroll", handle);
    return () => window.removeEventListener("scroll", handle);
  }, []);

  if (!visible) return null;

  return (
    <button
      className="back-to-top back-to-top--visible"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      ↑
    </button>
  );
}

function ScrollProgress() {
  useEffect(() => {
    function update() {
      const scroll = window.scrollY;
      const height = document.body.scrollHeight - window.innerHeight;
      const progress = scroll / height;
      const bar = document.querySelector(".scroll-progress");
      if (bar) bar.style.transform = `scaleX(${progress})`;
    }
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, []);

  return <div className="scroll-progress"></div>;
}

/* -----------------------------------------------------------
   MAIN APP
----------------------------------------------------------- */

function App() {
  const [theme, setTheme] = useState(getInitialTheme());

  const sections = ["home", "about", "projects", "games", "experience", "contact"];
  const activeSection = useScrollSpy(sections);

  useRevealOnScroll();

  useEffect(() => {
    document.documentElement.className = theme === "light" ? "theme-light" : "";
    localStorage.setItem("theme", theme);
  }, [theme]);

  function toggleTheme() {
    setTheme((t) => (t === "dark" ? "light" : "dark"));
  }

  return (
    <div className="app">
      <ScrollProgress />
      <Navbar activeSection={activeSection} theme={theme} toggleTheme={toggleTheme} />

      <main className="app__content">
        <Hero />
        <About />
        <Projects />
        <Games />
        <Experience />
        <Contact />
      </main>

      <BackToTop />

      <footer className="footer">
        <span>© {new Date().getFullYear()} ABDELMAGID OSMAN. All rights reserved.</span>
        <div className="footer__links">
          <a href="#home">Back to top</a>
          <a href="https://github.com/ABDELMAGID-9">GitHub</a>
        </div>
      </footer>
    </div>
  );
}

/* -----------------------------------------------------------
   RENDER
----------------------------------------------------------- */

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
