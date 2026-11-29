
"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Mail,
  Menu,
  Moon,
  Sun,
  Code2,
  ExternalLink,
  Sparkles,
  X,
} from "lucide-react";

function GitHubIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .8a11.3 11.3 0 0 0-3.57 22.02c.57.1.77-.25.77-.55v-2.1c-3.14.68-3.8-1.33-3.8-1.33-.52-1.3-1.27-1.65-1.27-1.65-1.04-.71.08-.7.08-.7 1.15.08 1.75 1.18 1.75 1.18 1.02 1.75 2.67 1.25 3.32.96.1-.74.4-1.25.73-1.54-2.5-.28-5.13-1.25-5.13-5.57 0-1.23.44-2.23 1.17-3.02-.12-.29-.51-1.44.11-2.99 0 0 .96-.31 3.11 1.15a10.8 10.8 0 0 1 5.66 0c2.16-1.46 3.11-1.15 3.11-1.15.62 1.55.23 2.7.11 2.99.73.79 1.17 1.79 1.17 3.02 0 4.33-2.63 5.28-5.14 5.56.41.36.77 1.04.77 2.1v3.1c0 .3.2.65.78.54A11.3 11.3 0 0 0 12 .8Z" />
    </svg>
  );
}

function InstagramIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function LinkedInIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.45H4.97V9h2.96v9.45ZM6.45 7.71a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12 10.74h-2.95v-4.6c0-1.1-.02-2.52-1.54-2.52-1.54 0-1.78 1.2-1.78 2.44v4.68H9.23V9h2.83v1.29h.04c.39-.74 1.36-1.52 2.8-1.52 2.99 0 3.55 1.97 3.55 4.53v5.15Z" />
    </svg>
  );
}

const projects = [
  {
    number: "01",
    title: "Yosu Delivery",
    category: "Full-Stack Web Development",
    description: "An online delivery platform designed to connect customers with products through a modern shopping and ordering experience.",
    technologies: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
    color: "from-orange-500/20 to-amber-500/5",
    icon: "🛍️",
    link: "#",
    github: "#",
  },
  {
    number: "02",
    title: "Half Life Awards",
    category: "Web Application",
    description: "An interactive awards platform featuring user authentication, voting functionality, and sponsor management.",
    technologies: ["Next.js", "Supabase", "JavaScript", "CSS"],
    color: "from-purple-500/20 to-pink-500/5",
    icon: "🏆",
    link: "#",
    github: "#",
  },
  {
    number: "03",
    title: "Telegram Automation Bot",
    category: "Python Development",
    description: "A Telegram bot project built to automate interactions and provide useful responses through messaging.",
    technologies: ["Python", "Telegram API", "Git", "Render"],
    color: "from-blue-500/20 to-cyan-500/5",
    icon: "🤖",
    link: "#",
    github: "#",
  },
];

const skills = [
  { name: "HTML & CSS", level: "Web foundations" },
  { name: "JavaScript", level: "Frontend development" },
  { name: "TypeScript", level: "Type-safe development" },
  { name: "React & Next.js", level: "Web applications" },
  { name: "Tailwind CSS", level: "Responsive interfaces" },
  { name: "Python", level: "Programming & automation" },
  { name: "Supabase", level: "Backend & database" },
  { name: "Git & GitHub", level: "Version control" },
];

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Home() {
  const [darkMode, setDarkMode] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  const theme = darkMode
    ? {
        page: "bg-[#09090b] text-white",
        surface: "bg-[#111114]",
        card: "bg-[#111114] border-white/10",
        muted: "text-zinc-400",
        border: "border-white/10",
        nav: "bg-[#09090b]/85 border-white/10",
      }
    : {
        page: "bg-[#fafafa] text-zinc-950",
        surface: "bg-white",
        card: "bg-white border-zinc-200",
        muted: "text-zinc-500",
        border: "border-zinc-200",
        nav: "bg-white/85 border-zinc-200",
      };

  return (
    <main className={`${theme.page} min-h-screen overflow-hidden transition-colors duration-300`}>
      {/* NAVIGATION */}
      <header className={`fixed top-0 z-50 w-full border-b backdrop-blur-xl ${theme.nav}`}>
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
          <a href="#home" className="text-2xl font-black tracking-tight">
            Y<span className="text-orange-500">.</span>
          </a>

          <nav className="hidden items-center gap-9 md:flex">
            {navigation.map((item) => (
              <a key={item.label} href={item.href} className={`text-sm transition-colors hover:text-orange-500 ${theme.muted}`}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button onClick={() => setDarkMode(!darkMode)} aria-label="Toggle color theme" className={`rounded-full border p-2.5 transition hover:border-orange-500 hover:text-orange-500 ${theme.border}`}>
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <a href="#contact" className="hidden rounded-full bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600 sm:inline-flex">
              Let's talk
            </a>

            <button onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation menu" className="rounded-lg p-2 md:hidden">
              {menuOpen ? <X size={23} /> : <Menu size={23} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className={`overflow-hidden border-t px-6 pb-5 md:hidden ${theme.border}`}
            >
              {navigation.map((item) => (
                <a key={item.label} href={item.href} onClick={() => setMenuOpen(false)} className={`block py-3 text-sm ${theme.muted}`}>
                  {item.label}
                </a>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* HERO */}
      <section id="home" className="relative mx-auto flex min-h-screen max-w-7xl items-center px-6 pb-20 pt-32 lg:px-10">
        <div className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-orange-500/10 blur-[120px]" />
        <div className="pointer-events-none absolute right-0 top-40 h-96 w-96 rounded-full bg-purple-500/10 blur-[120px]" />

        <div className="grid w-full items-center gap-16 lg:grid-cols-[1.2fr_0.8fr]">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-2 text-sm text-orange-500">
              <Sparkles size={15} />
              Welcome to my portfolio
            </div>

            <p className={`mb-4 text-lg ${theme.muted}`}>Hello, I'm</p>

            <h1 className="text-5xl font-black leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
              Yoseph
              <br />
              <span className="bg-gradient-to-r from-orange-500 via-amber-400 to-orange-500 bg-clip-text text-transparent">
                Sisay.
              </span>
            </h1>

            <h2 className="mt-7 text-xl font-semibold sm:text-2xl">Developer & Digital Creator</h2>

            <p className={`mt-6 max-w-xl text-base leading-8 ${theme.muted}`}>
              I build modern web experiences, explore technology, and turn ideas into practical digital solutions. I'm passionate about programming, creativity, and continuous learning.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-7 py-4 font-semibold text-white transition hover:-translate-y-1 hover:bg-orange-600">
                Explore my work <ArrowRight size={18} />
              </a>
              <a href="#contact" className={`inline-flex items-center gap-2 rounded-full border px-7 py-4 font-semibold transition hover:border-orange-500 hover:text-orange-500 ${theme.border}`}>
                Contact me <Mail size={18} />
              </a>
            </div>

            <div className="mt-12 flex items-center gap-5">
              <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub" className={`transition hover:-translate-y-1 hover:text-orange-500 ${theme.muted}`}>
                <GitHubIcon />
              </a>
              <a href="https://linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className={`transition hover:-translate-y-1 hover:text-orange-500 ${theme.muted}`}>
                <LinkedInIcon />
              </a>
              <a href="https://instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram" className={`transition hover:-translate-y-1 hover:text-orange-500 ${theme.muted}`}>
                <InstagramIcon />
              </a>
              <a href="mailto:hello@example.com" aria-label="Email" className={`transition hover:-translate-y-1 hover:text-orange-500 ${theme.muted}`}>
                <Mail size={22} />
              </a>
            </div>
          </motion.div>

          {/* PROFILE PHOTO */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative mx-auto w-full max-w-md"
          >
            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-orange-500/30 to-purple-500/20 blur-2xl" />

            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#111114] p-3 shadow-2xl">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem]">
                <Image
                  src="/images/profile.jpg"
                  alt="Yoseph Sisay"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 450px"
                  className="object-cover object-center"
                />
              </div>

              <div className="px-5 py-5">
                <h3 className="text-2xl font-bold text-white">Yoseph Sisay</h3>
                <p className="mt-2 text-sm text-zinc-400">Developer & Digital Creator</p>
              </div>
            </div>
          </motion.div>
        </div>

        <a href="#about" aria-label="Scroll to about section" className={`absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce ${theme.muted}`}>
          <ArrowDown size={23} />
        </a>
      </section>

      {/* ABOUT */}
      <section id="about" className={`border-t py-28 ${theme.border}`}>
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <motion.div initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="grid gap-14 lg:grid-cols-2">
            <div>
              <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-orange-500">About me</p>
              <h2 className="text-4xl font-black leading-tight sm:text-5xl">Curious mind.<br />Creative builder.</h2>
            </div>
            <div>
              <p className={`text-lg leading-9 ${theme.muted}`}>
                I'm Yoseph Sisay, a technology enthusiast interested in software development and digital innovation. I enjoy experimenting with new technologies, solving problems, and creating useful applications.
              </p>
              <p className={`mt-5 text-lg leading-9 ${theme.muted}`}>
                My journey is built on curiosity, hands-on projects, and the belief that consistent learning can turn ambitious ideas into real products.
              </p>
              <a href="#contact" className="mt-8 inline-flex items-center gap-2 font-semibold text-orange-500 hover:gap-4">
                Let's connect <ArrowRight size={18} />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className={`border-t py-28 ${theme.border}`}>
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-14 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-orange-500">Selected work</p>
              <h2 className="text-4xl font-black sm:text-5xl">Featured projects<span className="text-orange-500">.</span></h2>
            </div>
            <p className={`max-w-sm leading-7 ${theme.muted}`}>
              A selection of projects that reflect my interests and development journey.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <motion.article key={project.number} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.12 }} className={`group overflow-hidden rounded-3xl border transition duration-300 hover:-translate-y-2 hover:border-orange-500/50 ${theme.card}`}>
                <div className={`flex h-52 items-center justify-center bg-gradient-to-br ${project.color}`}>
                  <span className="text-7xl transition duration-300 group-hover:scale-110">{project.icon}</span>
                </div>

                <div className="p-7">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="text-xs font-bold tracking-widest text-orange-500">PROJECT {project.number}</span>
                    <Code2 size={18} className={theme.muted} />
                  </div>
                  <p className={`mb-2 text-xs ${theme.muted}`}>{project.category}</p>
                  <h3 className="text-2xl font-bold">{project.title}</h3>
                  <p className={`mt-4 min-h-24 text-sm leading-7 ${theme.muted}`}>{project.description}</p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span key={technology} className="rounded-full bg-orange-500/10 px-3 py-1.5 text-xs text-orange-500">
                        {technology}
                      </span>
                    ))}
                  </div>

                  <div className={`mt-7 flex gap-5 border-t pt-5 ${theme.border}`}>
                    <a href={project.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold transition hover:text-orange-500">
                      Live demo <ExternalLink size={15} />
                    </a>
                    <a href={project.github} target="_blank" rel="noreferrer" className={`inline-flex items-center gap-2 text-sm font-semibold transition hover:text-orange-500 ${theme.muted}`}>
                      <GitHubIcon size={16} /> Source
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className={`border-t py-28 ${theme.border}`}>
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-14">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-orange-500">My capabilities</p>
            <h2 className="text-4xl font-black sm:text-5xl">Tools & technologies<span className="text-orange-500">.</span></h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map((skill, index) => (
              <motion.div key={skill.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }} className={`rounded-2xl border p-6 transition hover:-translate-y-1 hover:border-orange-500/50 ${theme.card}`}>
                <Code2 className="mb-5 text-orange-500" size={25} />
                <h3 className="font-bold">{skill.name}</h3>
                <p className={`mt-2 text-sm ${theme.muted}`}>{skill.level}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className={`border-t py-28 ${theme.border}`}>
        <div className="mx-auto max-w-5xl px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-500/10 text-orange-500">
              <Mail size={30} />
            </div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-orange-500">Get in touch</p>
            <h2 className="text-4xl font-black sm:text-6xl">
              Have an idea?<br />
              <span className="text-orange-500">Let's build it.</span>
            </h2>
            <p className={`mx-auto mt-7 max-w-xl text-lg leading-8 ${theme.muted}`}>
              Have a project, collaboration, or opportunity in mind? I'd love to hear from you.
            </p>
            <a href="mailto:hello@example.com" className="mt-10 inline-flex items-center gap-3 rounded-full bg-orange-500 px-8 py-4 font-bold text-white transition hover:-translate-y-1 hover:bg-orange-600">
              <Mail size={19} /> Send me an email <ArrowRight size={18} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className={`border-t py-8 ${theme.border}`}>
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-sm sm:flex-row lg:px-10">
          <a href="#home" className="text-xl font-black">Y<span className="text-orange-500">.</span></a>
          <p className={theme.muted}>© {new Date().getFullYear()} Yoseph Sisay. All rights reserved.</p>
          <a href="#home" className="font-medium transition hover:text-orange-500">Back to top ↑</a>
        </div>
      </footer>
    </main>
  );
}
