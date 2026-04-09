import Link from "next/link";
import { ArrowRight, Github, Linkedin, ChevronDown } from "lucide-react";
import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/lib/data";

export default function HomePage() {
  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-slate-50 to-white">
        {/* Background grid */}
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f010_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f010_1px,transparent_1px)] bg-[size:48px_48px]"
        />
        {/* Glow blobs */}
        <div
          aria-hidden
          className="absolute top-20 left-1/4 w-96 h-96 bg-brand-400/10 rounded-full blur-3xl pointer-events-none"
        />
        <div
          aria-hidden
          className="absolute bottom-20 right-1/4 w-96 h-96 bg-violet-400/10 rounded-full blur-3xl pointer-events-none"
        />

        <div className="relative z-10 max-w-4xl mx-auto section-padding text-center">
          {/* Availability badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-emerald-200 bg-emerald-50 text-emerald-700 text-sm font-medium mb-8">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Available for new opportunities
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-slate-900 tracking-tight mb-6">
            Hi, I&apos;m{" "}
            <span className="gradient-text">Alex Morgan</span>
          </h1>

          <p className="text-xl md:text-2xl text-slate-500 font-light mb-4 max-w-2xl mx-auto">
            Full-Stack Engineer
          </p>

          <p className="text-slate-500 text-base md:text-lg leading-relaxed max-w-xl mx-auto mb-10">
            I build scalable web applications, developer tools, and cloud infrastructure.
            Passionate about clean code, great UX, and open source.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-600 text-white font-semibold hover:bg-brand-700 transition-colors shadow-lg shadow-brand-500/20"
            >
              View My Work
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-slate-200 text-slate-700 font-semibold hover:bg-slate-50 hover:border-slate-300 transition-colors"
            >
              Get In Touch
            </Link>
          </div>

          <div className="flex items-center justify-center gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-lg flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-all"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-lg flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-all"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <a
          href="#featured"
          aria-label="Scroll down"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-slate-400 hover:text-brand-500 transition-colors"
        >
          <ChevronDown className="w-6 h-6" />
        </a>
      </section>

      {/* ── Featured Projects ── */}
      <section id="featured" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto section-padding">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4">
            <div>
              <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase text-brand-600 bg-brand-50 mb-4">
                Work
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                Featured Projects
              </h2>
            </div>
            <Link
              href="/projects"
              className="flex items-center gap-2 text-sm font-medium text-brand-600 hover:text-brand-700 transition-colors shrink-0"
            >
              View all projects <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats strip ── */}
      <section className="py-16 bg-slate-900 text-white">
        <div className="max-w-6xl mx-auto section-padding">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "6+", label: "Years of Experience" },
              { value: "40+", label: "Projects Shipped" },
              { value: "3k+", label: "GitHub Stars" },
              { value: "15+", label: "Open Source Contributions" },
            ].map(({ value, label }) => (
              <div key={label}>
                <p className="text-4xl font-bold gradient-text mb-2">{value}</p>
                <p className="text-slate-400 text-sm">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto section-padding text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Let&apos;s build something great together
          </h2>
          <p className="text-slate-500 text-lg mb-8 max-w-lg mx-auto">
            Whether you have a project in mind, a role to fill, or just want to connect — my inbox is always open.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-brand-600 text-white font-semibold hover:bg-brand-700 transition-colors shadow-lg shadow-brand-500/20"
          >
            Send Me a Message <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
