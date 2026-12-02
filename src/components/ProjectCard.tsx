"use client";

import { Project } from "../data/projects";
import { ArrowUpRight, ArrowRight, Code2 } from "lucide-react";

type Props = { project: Project; openModal: () => void };

const withBasePath = (src: string) => {
  if (/^(https?:)?\/\//.test(src) || src.startsWith("data:")) return src;
  const clean = src.replace(/^\.\//, "").replace(/^\//, "");
  return (process.env.NODE_ENV === "production" ? "/dg-portfolio" : "") + "/" + clean;
};

export default function ProjectCard({ project, openModal }: Props) {
  const independent = !!project.demo;
  return (
    <article className="group flex w-full max-w-[24rem] sm:w-[22rem] h-full flex-col overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--case-card)] text-[var(--fg)] shadow-sm transition-shadow hover:shadow-lg">
      <button type="button" onClick={openModal} aria-label={"View project details: " + project.title} className="relative block w-full aspect-[16/10] overflow-hidden border-b border-[var(--hairline)] bg-[var(--case-card)] text-left focus-visible:outline-2 focus-visible:outline-offset-[-4px]">
        {project.image ? <img src={withBasePath(project.image)} alt={project.title + " preview"} loading="lazy" className="h-full w-full object-cover object-top motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.025]" /> : <div className="flex h-full items-center justify-center"><Code2 size={48} aria-hidden="true" /></div>}
      </button>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <p className="text-[11px] font-semibold uppercase tracking-[.12em] text-[var(--muted)]">{project.client || (independent ? "Independent project" : project.category || "Engineering project")}</p>
        <h3 className="text-xl font-bold leading-snug">{project.title}</h3>
        <p className="text-sm text-[var(--muted)]">{project.role}</p>
        <p className="text-sm leading-relaxed text-[var(--muted)]">{project.shortDescription || project.description}</p>
        <div className="flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.tech.slice(0, 5).map(t => <span key={t} className="rounded-md border border-[var(--hairline)] px-2 py-1 text-xs">{t}</span>)}
        </div>
        <div className="mt-auto flex flex-col gap-2 border-t border-[var(--hairline)] pt-4">
          {project.demo && project.link ? <a href={project.link} className="flex min-h-11 items-center justify-between rounded-lg bg-[var(--accent)] px-3 py-2 text-sm font-semibold text-white hover:opacity-90">Explore case study <ArrowRight size={16} aria-hidden="true" /></a> : <button type="button" onClick={openModal} className="flex min-h-11 items-center justify-between rounded-lg bg-[var(--accent)] px-3 py-2 text-sm font-semibold text-white hover:opacity-90">View project details <ArrowRight size={16} aria-hidden="true" /></button>}
          {project.demo && <div className="flex flex-wrap gap-2"><a href={project.demo} target="_blank" rel="noopener noreferrer" className="flex min-h-10 flex-1 items-center justify-center gap-1 rounded-lg border border-[var(--hairline)] px-2 text-xs font-semibold hover:border-[var(--accent)]">Live application <ArrowUpRight size={14}/></a>{project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex min-h-10 flex-1 items-center justify-center gap-1 rounded-lg border border-[var(--hairline)] px-2 text-xs font-semibold hover:border-[var(--accent)]">Source code <Code2 size={14}/></a>}</div>}
          {project.demo && <button type="button" onClick={openModal} className="min-h-9 text-xs font-medium text-[var(--muted)] hover:underline">Quick project overview</button>}
        </div>
      </div>
    </article>
  );
}
