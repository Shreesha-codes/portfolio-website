import { portfolioData } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Top Navigation */}
      <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
          <a
            href="#"
            className="font-mono text-sm font-semibold tracking-tight text-zinc-100 hover:text-emerald-400 transition-colors"
          >
            ~/{portfolioData.name.toLowerCase().replace(/\s+/g, "-")}
          </a>
          <nav className="flex items-center gap-6 text-sm text-zinc-400">
            <a href="#experience" className="hover:text-zinc-100 transition-colors">
              Experience
            </a>
            <a href="#projects" className="hover:text-zinc-100 transition-colors">
              Projects
            </a>
            <a href="#skills" className="hover:text-zinc-100 transition-colors">
              Skills
            </a>
            <a href="#contact" className="hover:text-zinc-100 transition-colors">
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-16 space-y-24">
        {/* Hero Section */}
        <section className="space-y-6 pt-4">
          <div
            className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/70 px-3 py-1 text-xs font-mono text-zinc-300"
            style={{ animationDelay: "0ms" }}
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            {portfolioData.availability} · {portfolioData.location}
          </div>

          <div
            className="animate-fade-up space-y-3"
            style={{ animationDelay: "90ms" }}
          >
            <h1 className="text-4xl font-bold tracking-tight text-zinc-50 sm:text-5xl">
              {portfolioData.name}
            </h1>
            <p className="font-mono text-lg text-emerald-400">
              {portfolioData.role}
            </p>
          </div>

          <p
            className="animate-fade-up max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg"
            style={{ animationDelay: "180ms" }}
          >
            {portfolioData.bio}
          </p>

          <div
            className="animate-fade-up flex flex-wrap items-center gap-3 pt-2"
            style={{ animationDelay: "270ms" }}
          >
            <a
              href="#projects"
              className="rounded-lg bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-950 hover:bg-zinc-200 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2 text-sm font-medium text-zinc-200 hover:border-zinc-700 hover:bg-zinc-800 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
            >
              Get in Touch
            </a>
            <a
              href={portfolioData.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-zinc-800 px-4 py-2 text-sm font-mono text-zinc-400 hover:border-zinc-700 hover:text-zinc-100 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
            >
              GitHub ↗
            </a>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="space-y-8 scroll-mt-24">
          <Reveal>
            <div className="flex items-center gap-3">
              <h2 className="font-mono text-sm uppercase tracking-widest text-zinc-400">
                01. Experience
              </h2>
              <div className="h-px flex-1 bg-zinc-800" />
            </div>
          </Reveal>

          <div className="space-y-8">
            {portfolioData.experiences.map((exp, idx) => (
              <Reveal key={`${exp.company}-${exp.period}`} delayMs={idx * 100}>
                <article className="rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-zinc-700/80 hover:bg-zinc-900/60">
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                    <div>
                      <h3 className="text-lg font-semibold text-zinc-100">
                        {exp.role}
                      </h3>
                      <p className="text-sm text-emerald-400 font-mono">
                        {exp.company} · {exp.location}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-zinc-500">
                      {exp.period}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-zinc-400">
                    {exp.highlights.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span className="text-emerald-400 select-none">›</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {exp.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-zinc-800 bg-zinc-950 px-2.5 py-0.5 font-mono text-xs text-zinc-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="space-y-8 scroll-mt-24">
          <Reveal>
            <div className="flex items-center gap-3">
              <h2 className="font-mono text-sm uppercase tracking-widest text-zinc-400">
                02. Projects
              </h2>
              <div className="h-px flex-1 bg-zinc-800" />
            </div>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2">
            {portfolioData.projects.map((project, idx) => (
              <Reveal key={project.title} delayMs={idx * 90} className="h-full">
                <article className="group flex h-full flex-col justify-between rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:bg-zinc-900/70 hover:shadow-lg hover:shadow-emerald-950/20">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-lg font-semibold text-zinc-100 group-hover:text-emerald-300 transition-colors">
                        {project.title}
                      </h3>
                      {project.highlight && (
                        <span className="shrink-0 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                          {project.highlight}
                        </span>
                      )}
                    </div>
                    <p className="text-sm leading-relaxed text-zinc-400">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-6 space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-md border border-zinc-800 bg-zinc-950 px-2 py-0.5 font-mono text-xs text-zinc-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-4 text-xs font-mono">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-zinc-300 hover:text-emerald-400 transition-colors"
                      >
                        Source ↗
                      </a>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-zinc-300 hover:text-emerald-400 transition-colors"
                        >
                          Live Demo ↗
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="space-y-8 scroll-mt-24">
          <Reveal>
            <div className="flex items-center gap-3">
              <h2 className="font-mono text-sm uppercase tracking-widest text-zinc-400">
                03. Skills & Stack
              </h2>
              <div className="h-px flex-1 bg-zinc-800" />
            </div>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2">
            {portfolioData.skills.map((group, idx) => (
              <Reveal key={group.category} delayMs={idx * 80}>
                <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-5 space-y-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-zinc-700/80">
                  <h3 className="font-mono text-xs uppercase tracking-wider text-emerald-400">
                    {group.category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-zinc-800 bg-zinc-950 px-2.5 py-1 text-xs text-zinc-300 transition-colors hover:border-zinc-700 hover:text-zinc-100"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="space-y-6 scroll-mt-24">
          <Reveal>
            <div className="flex items-center gap-3">
              <h2 className="font-mono text-sm uppercase tracking-widest text-zinc-400">
                04. Contact
              </h2>
              <div className="h-px flex-1 bg-zinc-800" />
            </div>
          </Reveal>

          <Reveal delayMs={100}>
            <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-8 space-y-4">
              <h3 className="text-2xl font-semibold text-zinc-100">
                Let&apos;s build something together.
              </h3>
              <p className="max-w-xl text-sm leading-relaxed text-zinc-400">
                Whether you have a role in mind, a technical problem to solve, or
                just want to connect, my inbox is always open.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={`mailto:${portfolioData.email}`}
                  className="rounded-lg bg-emerald-500 px-4 py-2 text-sm font-medium text-zinc-950 hover:bg-emerald-400 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
                >
                  {portfolioData.email}
                </a>
                <a
                  href={portfolioData.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-sm text-zinc-400 hover:text-zinc-100 transition-colors"
                >
                  LinkedIn ↗
                </a>
                <a
                  href={portfolioData.socials.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-sm text-zinc-400 hover:text-zinc-100 transition-colors"
                >
                  X / Twitter ↗
                </a>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-zinc-800/80 py-8 text-center font-mono text-xs text-zinc-500">
        Built with Next.js &amp; Tailwind CSS · Deployed on Firebase Hosting
      </footer>
    </div>
  );
}
