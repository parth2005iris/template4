import type { Metadata } from "next";
import { SectionHeading } from "@/components/SectionHeading";
import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Projects",
  description: "A showcase of Alex Morgan's software engineering projects.",
};

export default function ProjectsPage() {
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-6xl mx-auto section-padding py-16">
        <SectionHeading
          label="Portfolio"
          title="Things I've Built"
          description="A selection of personal, open-source, and professional projects spanning full-stack development, infrastructure, and developer tooling."
        />

        {/* Featured */}
        <div className="mb-10">
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-5">
            Featured
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {featured.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>

        {/* All others */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-5">
            Other Projects
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {others.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>

        {/* GitHub CTA */}
        <div className="mt-16 rounded-2xl bg-slate-900 p-8 text-center">
          <h3 className="text-xl font-bold text-white mb-3">
            Want to see more?
          </h3>
          <p className="text-slate-400 text-sm mb-6 max-w-sm mx-auto">
            I have more experiments, tools, and work-in-progress repos on GitHub.
          </p>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-slate-900 font-semibold text-sm hover:bg-slate-100 transition-colors"
          >
            View GitHub Profile
          </a>
        </div>
      </div>
    </div>
  );
}
