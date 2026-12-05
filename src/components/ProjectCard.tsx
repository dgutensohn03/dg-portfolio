"use client";

import { Project } from "../data/projects";
import { projectUrl } from "../lib/projectUrls";
import { ArrowUpRight, ArrowRight, Code2 } from "lucide-react";

type Props = { project: Project; openModal: () => void };

export default function ProjectCard({ project, openModal }: Props) {
  const independent = !!project.demo;
  const hasCaseStudy = !!project.link && (!!project.demo || project.id === "ai-assisted-lifecycle");
  return (
    <article className="group flex w-full max-w-[24rem] sm:w-[22rem] h-full flex-col overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--case-card)] text-[var(--fg)] shadow-sm transition-shadow hover:shadow-lg">
      <button type="button" onClick={openModal} aria-label={"View project details: " + project.title} className="relative block w-full aspect-[16/10] overflow-hidden border-b border-[var(--hairline)] bg-[var(--case-card)] text-left focus-visible:outline-2 focus-visible:outline-offset-[-4px]">
        {project.image ? <img src={projectUrl(project.image)} alt={project.title + " preview"} loading="lazy" className="h-full w-full object-cover object-top motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.025]" /> : <div className="flex h-full items-center justify-center"><Code2 size={48} aria-hidden="true" /></div>}
      </button>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <p className="text-[11px] font-semibold uppercase tracking-[.12em] text-[var(--muted)]">{project.client || (independent ? "Independent project" : project.category || "Engineering project")}</p>
        <h3 className="text-xl font-bold leading-snug">{project.title}</h3>
        <p className="text-sm text-[var(--muted)]">{project.role}</p>
        <p className="text-sm leading-relaxed text-[var(--muted)]">{project.shortDescription || project.description}</p>
        <div className="flex flex-wrap gap-x-2 gap-y-1 text-xs text-[var(--muted)]" aria-label="Technologies">
          {project.tech.slice(0, 5).map((t, i) => <span key={t}>{i > 0 && <span aria-hidden="true" className="mr-2">·</span>}{t}</span>)}
        </div>
        <div className="mt-auto flex flex-col items-start gap-1 border-t border-[var(--hairline)] pt-4">
          {hasCaseStudy && project.link ? <a href={projectUrl(project.link)} className="portfolio-link portfolio-link-secondary">Explore case study <ArrowRight size={16} aria-hidden="true" /></a> : <button type="button" onClick={openModal} className="portfolio-link portfolio-link-secondary">View project details <ArrowRight size={16} aria-hidden="true" /></button>}
          {(project.demo || (hasCaseStudy && project.github)) && <div className="flex flex-wrap gap-x-4 gap-y-0">{project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer" className="portfolio-link portfolio-link-utility">Live application <ArrowUpRight size={14}/></a>}{project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" className="portfolio-link portfolio-link-utility">Source code <Code2 size={14}/></a>}</div>}
          {hasCaseStudy && <button type="button" onClick={openModal} className="portfolio-link portfolio-link-utility">Quick project overview</button>}
        </div>
      </div>
    </article>
  );
}
