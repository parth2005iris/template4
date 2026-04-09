import type { Metadata } from "next";
import { MapPin, Download, ExternalLink } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { skills, experience } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description: "Learn more about Alex Morgan — background, skills, and experience.",
};

export default function AboutPage() {
  return (
    <div className="pt-24 pb-20">
      {/* ── Bio ── */}
      <section className="max-w-6xl mx-auto section-padding py-16">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left — text */}
          <div>
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase text-brand-600 bg-brand-50 mb-6">
              About
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
              Turning ideas into{" "}
              <span className="gradient-text">production software</span>
            </h1>
            <div className="space-y-4 text-slate-500 leading-relaxed text-base">
              <p>
                I&apos;m Alex Morgan, a full-stack engineer with 6+ years of experience
                building everything from high-throughput financial APIs to developer-facing
                tooling. I currently work at{" "}
                <strong className="text-slate-800">Stripe</strong> on the Billing
                Automation team.
              </p>
              <p>
                My engineering philosophy centers on{" "}
                <em>pragmatic simplicity</em>: reach for the right abstraction at the
                right time, write code that a future teammate can maintain, and always
                ship with observability built in from day one.
              </p>
              <p>
                Outside of work I contribute to open-source projects, write about
                distributed systems on my blog, and occasionally speak at local meetups.
                When I&apos;m not at a keyboard I&apos;m trail running in the Bay Area or
                working through the classics on my reading list.
              </p>
            </div>

            <div className="flex items-center gap-2 text-slate-500 text-sm mt-6 mb-8">
              <MapPin className="w-4 h-4 text-brand-500" />
              San Francisco, CA — Open to remote
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="/resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-600 text-white font-semibold hover:bg-brand-700 transition-colors text-sm"
              >
                <Download className="w-4 h-4" /> Download Resume
              </a>
              <a
                href="https://blog.example.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-semibold hover:bg-slate-50 transition-colors text-sm"
              >
                Read My Blog <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right — avatar placeholder + quick facts */}
          <div className="space-y-6">
            {/* Avatar */}
            <div className="w-full aspect-square max-w-xs mx-auto lg:mx-0 rounded-3xl bg-gradient-to-br from-brand-400 to-violet-500 flex items-center justify-center shadow-2xl shadow-brand-500/20">
              <span className="text-white text-7xl font-bold select-none">AM</span>
            </div>

            {/* Quick facts */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Currently at", value: "Stripe" },
                { label: "Education", value: "B.S. CS, MIT" },
                { label: "Experience", value: "6+ years" },
                { label: "Timezone", value: "PST (UTC-8)" },
              ].map(({ label, value }) => (
                <div key={label} className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                  <p className="text-xs text-slate-400 font-medium mb-1">{label}</p>
                  <p className="text-slate-800 font-semibold text-sm">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Skills ── */}
      <section className="bg-slate-50 border-y border-slate-200 py-20">
        <div className="max-w-6xl mx-auto section-padding">
          <SectionHeading
            label="Skills"
            title="My Tech Stack"
            description="Technologies I work with day-to-day and the tools I reach for when starting a new project."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(skills).map(([category, items]) => (
              <div
                key={category}
                className="p-6 bg-white rounded-2xl border border-slate-200 hover:border-brand-200 hover:shadow-md transition-all"
              >
                <h3 className="text-xs font-bold uppercase tracking-widest text-brand-600 mb-4">
                  {category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-lg bg-slate-100 text-slate-700 text-sm font-mono font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Experience ── */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto section-padding">
          <SectionHeading
            label="Career"
            title="Work Experience"
            align="left"
          />

          <ol className="relative border-l-2 border-slate-200 ml-4 space-y-10">
            {experience.map((job, i) => (
              <li key={i} className="relative pl-8">
                {/* dot */}
                <span className="absolute -left-[11px] top-1.5 w-5 h-5 rounded-full bg-white border-2 border-brand-500 flex items-center justify-center">
                  <span className="w-2 h-2 rounded-full bg-brand-500" />
                </span>

                <span className="inline-block text-xs font-semibold text-slate-400 font-mono mb-2">
                  {job.period}
                </span>
                <h3 className="text-lg font-bold text-slate-900">
                  {job.role}{" "}
                  <span className="text-brand-600">@ {job.company}</span>
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed mt-2">
                  {job.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
