"use client";

import { ExternalLink, Github } from "lucide-react";
import { cn } from "@/lib/utils";

interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  github: string;
  live: string | null;
  featured: boolean;
  accent: string;
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative bg-white rounded-2xl border border-slate-200 overflow-hidden card-hover flex flex-col">
      {/* Accent bar */}
      <div className={cn("h-1 w-full bg-gradient-to-r", project.accent)} />

      <div className="p-6 flex flex-col flex-1">
        {project.featured && (
          <span className="inline-block text-xs font-semibold text-brand-600 uppercase tracking-widest mb-3">
            Featured
          </span>
        )}

        <h3 className="text-lg font-semibold text-slate-900 mb-3 leading-snug">
          {project.title}
        </h3>

        <p className="text-slate-500 text-sm leading-relaxed flex-1 mb-5">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-slate-100 text-slate-600 font-mono"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors"
          >
            <Github className="w-4 h-4" />
            Code
          </a>
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm font-medium text-brand-600 hover:text-brand-700 transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
