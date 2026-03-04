"use client";

import { useState, useEffect, useRef } from "react";

// ─── Data ────────────────────────────────────────────────────────────────────

const NAV_LINKS = ["About", "Skills", "Experience", "Projects", "Contact"];

const SKILLS: Record<string, string[]> = {
  Languages:   ["Java", "Python", "C++", "C", "TypeScript", "JavaScript", "SQL", "R", "C#"],
  Frameworks:  ["Springboot", "React", "Next.js", "TensorFlow", "PyTorch", "NumPy", "Pandas", "OpenCV", "GraphBLAS"],
  Tools:       ["Docker", "Git", "Linux", "AWS", "PostgreSQL", "MySQL", "Milvus", "Pinecone"],
  Expertise:   ["Machine Learning", "Full-Stack Dev", "Research", "NLP", "Data Analysis", "Agile"],
};

const EXPERIENCE = [
  {
    role: "Software Engineering Intern",
    company: "Incode",
    location: "San Francisco, CA",
    period: "June 2025 – Aug 2025",
    tags: ["Java", "Springboot", "React", "PostgreSQL", "TypeScript", "Docker", "Python"],
    bullets: [
      "Developed Incode's AI Policy Alignment agent — performs autonomous actions including searching for and purchasing items, connects to bank, does identity verification, and allows users to set natural language policies",
      "Leveraged Java Springboot and Python for engine backend, PSQL and React for the agent monitoring and admin panel",
      "Presented v1 and v2 of the Alignment Engine, along with research findings, to the Incode team",
    ],
  },
  {
    role: "Founder & CTO",
    company: "Equipade",
    location: "College Station, TX",
    period: "March 2025 – Nov 2025",
    tags: ["Python", "Java", "Springboot", "Docker", "Research", "Benchmarking"],
    bullets: [
      "Architected and deployed multi-modal customer service voice agents for clients in medical, manufacturing, and educational industries — involved in the full cycle from sales and marketing to product design and development",
      "Enabled after-hours customer support, cutting costs over 50% vs. live agents while maintaining quality and removing the need for in-depth training",
      "Developed back-end model achieving 96.5% accuracy on manufacturing-specific benchmarks, reducing error rate vs. alternatives like ChatGPT by 8x",
    ],
  },
  {
    role: "AI Software Engineering Intern",
    company: "Vinkos",
    location: "Mexico City, Mexico",
    period: "June 2024 – Aug 2024",
    tags: ["Python", "Milvus", "Pinecone", "Docker", "RAG"],
    bullets: [
      "Created a custom technical support LLM using Retrieval Augmented Generation (RAG) for internal company use, leveraging previous support tickets to optimize responses and improve the team's debugging process",
      "Researched RAG applications and established standards to select the best LLM, vector database, and RAG architecture per project — documented findings in detailed comparison matrices",
      "Presented research findings and finalized RAG application to senior managers and CEO",
    ],
  },
  {
    role: "Linear Algebra Computation Research",
    company: "Texas A&M — Dr. Tim Davis",
    location: "College Station, TX",
    period: "March 2024 – Dec 2024",
    tags: ["Python", "C", "LAGraph", "GraphBLAS"],
    bullets: [
      "Developed an algorithm using linear algebra for satisfiability problems, implementing backjumping and parallel processing",
      "Leveraged SuiteSparse: GraphBLAS and LAGraph in C and Python for efficient sparse matrix computations",
      "Built a framework for solving NP-complete problems through matrix operations",
    ],
  },
  {
    role: "Electronics Team Lead",
    company: "FLINT — Freshmen Leaders in New Technology",
    location: "College Station, TX",
    period: "Aug 2023 – June 2024",
    tags: ["Leadership", "Agile", "Hardware", "Prototyping"],
    bullets: [
      "Led a team of 20 to prototype and pitch an affordable E-bike conversion product to a board of faculty members",
      "Introduced and applied Agile practices for product development, fostering cross-functional communication skills",
    ],
  },
];

const PROJECTS = [
  {
    title: "SquidServers",
    description:
      "Minecraft hosting platform I co-founded. Built core Electron app features (multi-server hosting + non-vanilla world imports), secure deployment on Oracle Cloud with Cloudflare protections, and a full blog platform in Next.js. Programmatic SEO strategy drives 30k+ organic users.",
    tags: ["Electron", "TypeScript", "React", "Next.js", "Node.js", "Cloudflare", "Oracle Cloud"],
    href: "https://squidservers.com",
  },
  {
    title: "AI Stock Prediction Algorithm",
    description:
      "AI stock prediction model achieving 16.3% year-over-year performance on backtesting. Combined transformer and LSTM architectures for text + numerical data. Built a daily web scraper with Selenium and BeautifulSoup pulling from Yahoo Finance, Benzinga News, and more — hosted on AWS.",
    tags: ["Python", "PyTorch", "AWS", "NumPy", "Selenium", "BeautifulSoup", "S3"],
    href: "#",
  },
];

// ─── Hooks ───────────────────────────────────────────────────────────────────

function useScrollY() {
  const [y, setY] = useState(0);
  useEffect(() => {
    const onScroll = () => setY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return y;
}

function useInView(ref: React.RefObject<HTMLElement | null>) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [ref]);
  return inView;
}

// ─── Navbar ──────────────────────────────────────────────────────────────────

function Navbar({ scrollY }: { scrollY: number }) {
  const [open, setOpen] = useState(false);
  const scrolled = scrollY > 40;
  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "glass shadow-lg shadow-black/40" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <span className="font-mono text-sky-400 text-sm tracking-widest">JD.</span>
        <ul className="hidden md:flex gap-8">
          {NAV_LINKS.map((l) => (
            <li key={l}>
              <a
                href={`#${l.toLowerCase()}`}
                className="text-sm text-slate-400 hover:text-sky-400 transition-colors duration-200 tracking-wide"
              >
                {l}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="/Dondisch_Julio.pdf"
          target="_blank"
          className="hidden md:inline-flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-full border border-sky-500/50 text-sky-400 hover:bg-sky-500/10 transition-all duration-200"
        >
          Resume ↗
        </a>
        <button className="md:hidden text-slate-400 flex flex-col gap-1" onClick={() => setOpen(!open)}>
          <span className="block w-5 h-0.5 bg-current transition-all origin-center" style={{ transform: open ? "rotate(45deg) translateY(6px)" : "" }} />
          <span className="block w-5 h-0.5 bg-current transition-all" style={{ opacity: open ? 0 : 1 }} />
          <span className="block w-5 h-0.5 bg-current transition-all origin-center" style={{ transform: open ? "rotate(-45deg) translateY(-6px)" : "" }} />
        </button>
      </div>
      {open && (
        <div className="md:hidden glass border-t border-white/5 px-6 py-4 flex flex-col gap-4">
          {NAV_LINKS.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="text-sm text-slate-400 hover:text-sky-400 transition-colors"
            >
              {l}
            </a>
          ))}
          <a href="/Dondisch_Julio.pdf" target="_blank" className="text-sm text-sky-400">
            Resume ↗
          </a>
        </div>
      )}
    </nav>
  );
}

// ─── Hero ────────────────────────────────────────────────────────────────────

function Hero() {
  const titles = ["Software Engineer", "Founder & CTO", "CS @ Texas A&M '26", "Builder"];
  const [idx, setIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = titles[idx];
    let timeout: ReturnType<typeof setTimeout>;
    if (!deleting && displayed.length < full.length) {
      timeout = setTimeout(() => setDisplayed(full.slice(0, displayed.length + 1)), 80);
    } else if (!deleting && displayed.length === full.length) {
      timeout = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 45);
    } else {
      setDeleting(false);
      setIdx((i) => (i + 1) % titles.length);
    }
    return () => clearTimeout(timeout);
  });

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Grid background */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(56,189,248,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.04) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      {/* Radial glow */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(56,189,248,0.08) 0%, transparent 70%)" }}
      />
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <p className="font-mono text-sky-400 text-sm tracking-[0.3em] mb-6 animate-fade-in-up opacity-0 delay-100">
          HI, I&apos;M
        </p>
        <h1 className="text-6xl md:text-8xl font-bold tracking-tight mb-4 animate-fade-in-up opacity-0 delay-200">
          <span className="bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
            Julio
          </span>{" "}
          <span className="bg-gradient-to-r from-sky-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent animate-gradient-x">
            Dondisch
          </span>
        </h1>
        <div className="h-10 flex items-center justify-center gap-1 mb-8 animate-fade-in-up opacity-0 delay-300">
          <span className="text-xl md:text-2xl text-slate-400 font-light">{displayed}</span>
          <span className="w-0.5 h-6 bg-sky-400 animate-blink" />
        </div>
        <p className="text-slate-400 max-w-xl mx-auto leading-relaxed mb-10 animate-fade-in-up opacity-0 delay-400">
          CS student at Texas A&amp;M (GPA 3.91, Dec&nbsp;2026). Future Epic employee, former intern at Incode &amp; Vinkos,
          co-founder of SquidServers.
        </p>
        <div className="flex flex-wrap gap-4 justify-center animate-fade-in-up opacity-0 delay-500">
          <a
            href="#projects"
            className="px-6 py-3 rounded-full bg-gradient-to-r from-sky-500 to-cyan-500 text-white font-semibold text-sm hover:shadow-lg hover:shadow-sky-500/25 hover:scale-105 transition-all duration-200"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="px-6 py-3 rounded-full border border-slate-600 text-slate-300 text-sm font-semibold hover:border-sky-500/50 hover:text-sky-400 transition-all duration-200"
          >
            Get In Touch
          </a>
        </div>
      </div>
      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-float">
        <div className="w-5 h-8 rounded-full border border-slate-600 flex justify-center pt-1.5">
          <div className="w-0.5 h-2 bg-sky-400 rounded-full" />
        </div>
      </div>
    </section>
  );
}

// ─── Section Title ────────────────────────────────────────────────────────────

function SectionTitle({ label, title }: { label: string; title: string }) {
  return (
    <div className="mb-14 text-center">
      <p className="font-mono text-sky-400 text-xs tracking-[0.3em] mb-3">{label}</p>
      <h2 className="text-3xl md:text-4xl font-bold text-white">{title}</h2>
      <div className="mx-auto mt-4 h-px w-16 bg-gradient-to-r from-transparent via-sky-400 to-transparent" />
    </div>
  );
}

// ─── About ───────────────────────────────────────────────────────────────────

function About() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref);
  return (
    <section id="about" ref={ref} className="py-28 max-w-6xl mx-auto px-6">
      <div
        className={`transition-all duration-700 ${
          inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <SectionTitle label="// WHO I AM" title="About Me" />
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-4 text-slate-400 leading-relaxed">
            <p>
              Senior CS student at{" "}
              <span className="text-sky-400 font-medium">Texas A&amp;M University</span>{" "}
              (GPA&nbsp;3.91, Minor in Math &amp; Psychology), graduating December 2026.
              I&apos;ve interned at{" "}
              <span className="text-teal-400 font-medium">Incode</span> (San Francisco) and{" "}
              <span className="text-teal-400 font-medium">Vinkos</span> (Mexico City),
              and co-founded <span className="text-teal-400 font-medium">SquidServers</span>,
              a Minecraft hosting platform driving 30k+ organic users.
            </p>
            <p>
              I&apos;ve done research in linear algebra computation with{" "}
              <span className="text-sky-400 font-medium">Dr. Tim Davis</span>, building
              frameworks for NP-complete problems via sparse matrix operations.
              Outside of CS I&apos;m a native English and Spanish speaker, and I
              enjoy Formula 1, lifting, and travel.
            </p>
            <p className="font-mono text-xs text-slate-600">
              <span className="text-sky-400">const</span> julio = &#123;{" "}
              gpa: <span className="text-teal-400">&quot;3.91&quot;</span>,{" "}
              grad: <span className="text-teal-400">&quot;Dec 2026&quot;</span>,{" "}
              languages: <span className="text-teal-400">[&quot;EN&quot;, &quot;ES&quot;]</span> &#125;;
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { num: "3.91",       sub: "GPA"         },
              { num: "Dec 2026",   sub: "Graduating"  },
              { num: "CS + Math",  sub: "Major/Minor" },
              { num: "EN + ES",    sub: "Bilingual"   },
            ].map(({ num, sub }) => (
              <div key={sub} className="glass rounded-2xl p-6 text-center glow">
                <p className="text-xl font-bold bg-gradient-to-r from-sky-400 to-teal-400 bg-clip-text text-transparent">
                  {num}
                </p>
                <p className="text-xs text-slate-500 mt-1 tracking-wide">{sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Skills ───────────────────────────────────────────────────────────────────

function Skills() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref);
  return (
    <section
      id="skills"
      ref={ref}
      className="py-28 bg-gradient-to-b from-transparent to-slate-900/30"
    >
      <div
        className={`max-w-6xl mx-auto px-6 transition-all duration-700 ${
          inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <SectionTitle label="// WHAT I USE" title="Skills" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Object.entries(SKILLS).map(([cat, items]) => (
            <div
              key={cat}
              className="glass rounded-2xl p-6 hover:glow transition-all duration-300"
            >
              <h3 className="text-xs font-mono text-sky-400 tracking-widest mb-4">
                {cat.toUpperCase()}
              </h3>
              <div className="flex flex-wrap gap-2">
                {items.map((s) => (
                  <span
                    key={s}
                    className="text-xs px-2.5 py-1 rounded-full bg-slate-800/80 text-slate-300 border border-slate-700/50 hover:border-sky-500/40 hover:text-sky-300 transition-colors duration-200"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Experience ───────────────────────────────────────────────────────────────

function Experience() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref);
  return (
    <section id="experience" ref={ref} className="py-28 max-w-6xl mx-auto px-6">
      <div
        className={`transition-all duration-700 ${
          inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <SectionTitle label="// WHERE I'VE BEEN" title="Experience" />
        <div className="relative">
          <div className="absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-sky-500/60 via-teal-500/30 to-transparent hidden md:block" />
          <div className="space-y-10">
            {EXPERIENCE.map((e, i) => (
              <div key={i} className="md:pl-14 relative">
                <div className="hidden md:flex absolute left-0 top-1.5 w-8 h-8 rounded-full border border-sky-500/40 bg-slate-900 items-center justify-center text-sky-400 text-xs font-bold">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className="glass rounded-2xl p-6 hover:glow transition-all duration-300">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                    <div>
                      <h3 className="font-semibold text-white text-lg">{e.role}</h3>
                      <p className="text-sky-400 text-sm font-medium">{e.company}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className="text-xs font-mono text-slate-500 bg-slate-800 px-3 py-1 rounded-full whitespace-nowrap">
                        {e.period}
                      </span>
                      <span className="text-xs text-slate-600">{e.location}</span>
                    </div>
                  </div>
                  {"tags" in e && (
                    <div className="flex flex-wrap gap-1.5 mb-3 mt-2">
                      {(e as typeof e & { tags: string[] }).tags.map((t) => (
                        <span key={t} className="text-xs px-2 py-0.5 rounded-full bg-teal-500/10 text-teal-400 border border-teal-500/20">
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                  <ul className="space-y-1.5">
                    {e.bullets.map((b, j) => (
                      <li key={j} className="text-sm text-slate-400 flex gap-2">
                        <span className="text-teal-400 mt-0.5 shrink-0">▸</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Projects ─────────────────────────────────────────────────────────────────

function Projects() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref);
  return (
    <section
      id="projects"
      ref={ref}
      className="py-28 bg-gradient-to-b from-transparent to-slate-900/30"
    >
      <div
        className={`max-w-6xl mx-auto px-6 transition-all duration-700 ${
          inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <SectionTitle label="// WHAT I'VE BUILT" title="Projects" />
        <div className="grid sm:grid-cols-2 gap-6">
          {PROJECTS.map((p) => (
            <a
              key={p.title}
              href={p.href}
              className="glass rounded-2xl p-6 flex flex-col gap-4 group hover:glow hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-start justify-between">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500/20 to-teal-500/20 border border-sky-500/20 flex items-center justify-center text-sky-400">
                  <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5" />
                  </svg>
                </div>
                <span className="text-slate-600 group-hover:text-sky-400 transition-colors">
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25" />
                  </svg>
                </span>
              </div>
              <div>
                <h3 className="font-semibold text-white mb-2 group-hover:text-sky-300 transition-colors">
                  {p.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">{p.description}</p>
              </div>
              <div className="flex flex-wrap gap-2 mt-auto">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2.5 py-0.5 rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/20"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Contact ──────────────────────────────────────────────────────────────────

function Contact() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref);
  const links = [
    { label: "Email",    href: "mailto:dondischj@tamu.edu",              icon: "✉"  },
    { label: "GitHub",   href: "https://github.com/juliodondisch",        icon: "⌥"  },
    { label: "LinkedIn", href: "https://linkedin.com/in/juliodondisch",   icon: "in" },
    { label: "Resume",   href: "/Dondisch_Julio.pdf",                     icon: "↓"  },
  ];
  return (
    <section id="contact" ref={ref} className="py-28 max-w-6xl mx-auto px-6">
      <div
        className={`transition-all duration-700 ${
          inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <SectionTitle label="// SAY HELLO" title="Get In Touch" />
        <div className="max-w-xl mx-auto text-center">
          <p className="text-slate-400 leading-relaxed mb-10">
            Have a project, a question, or just want to connect? My inbox is open.
            Also reachable at{" "}
            <span className="text-sky-400 font-mono">+1 (979) 344-8214</span>.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {links.map(({ label, href, icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") || href.endsWith(".pdf") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 rounded-full glass border border-slate-700 text-slate-300 text-sm hover:border-sky-500/50 hover:text-sky-400 transition-all duration-200"
              >
                <span className="font-mono">{icon}</span> {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="border-t border-white/5 py-8 text-center">
      <p className="text-xs text-slate-600 font-mono">
        Built by <span className="text-sky-400">Julio Dondisch</span>
        {" · "}
        <span>{new Date().getFullYear()}</span>
        {" · "}
        Next.js + Tailwind
      </p>
    </footer>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Home() {
  const scrollY = useScrollY();
  return (
    <main className="min-h-screen bg-[#080c14] text-slate-200 overflow-x-hidden">
      <Navbar scrollY={scrollY} />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Contact />
      <Footer />
    </main>
  );
}
