"use client";

import Link from "next/link";
import { ArrowRight, Code2, Server, ChartNoAxesCombined, Users, ShieldCheck, Sparkles } from "lucide-react";

const capabilities = [
  { icon: Code2, title: "Frontend & UX engineering", detail: "React, Next.js, TypeScript, Vue, accessible interfaces and design systems." },
  { icon: Server, title: "Backend & integration", detail: "Node.js, REST APIs, PostgreSQL, Firebase, OAuth 2.0 and Microsoft Entra ID." },
  { icon: ChartNoAxesCombined, title: "Data & learning systems", detail: "Event modeling, xAPI, SCORM, LMS/LRS integration and actionable analytics." },
  { icon: Users, title: "Technical leadership", detail: "Technical direction, mentoring, estimation, stakeholder collaboration and delivery." },
  { icon: ShieldCheck, title: "Quality & delivery", detail: "Automated testing, CI/CD, Docker, accessibility, performance and production support." },
  { icon: Sparkles, title: "Independent engineering exploration", detail: "AI-assisted workflows, MCP, Python data pipelines, .NET and operational platforms." },
];

export default function About() {
  return (
    <div className="w-full" data-about-layout>
      <div className="grid gap-8 lg:grid-cols-[.85fr_1.15fr] lg:gap-14">
        <div>
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[.16em] text-[var(--muted)]"><span className="h-px w-7 bg-[var(--accent)]" /> About me</p>
          <h2 className="mt-5 max-w-lg text-4xl font-semibold leading-[1.08] tracking-[-.04em] sm:text-5xl">Thoughtful engineering<span className="text-[var(--accent)]">.</span><br /> Meaningful impact<span className="text-[var(--accent)]">.</span></h2>
          <p className="mt-5 text-base leading-relaxed text-[var(--muted)] sm:text-lg">I build software at the intersection of architecture, design, and data. Over a decade of professional technology experience has taught me that useful systems begin with understanding the people and problems behind them.</p>
          <blockquote className="mt-7 border-l-2 border-[var(--accent)] pl-4 text-base font-medium leading-relaxed text-[var(--fg)]">“Good engineering is invisible — it gets out of the way so people can work clearly.”</blockquote>
          <Link href="/experience/" className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-lg border border-[var(--hairline)] px-4 py-2 text-sm font-semibold hover:border-[var(--accent)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]">Explore my experience <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
        <div className="space-y-5 text-base leading-relaxed text-[var(--muted)]">
          <article className="rounded-2xl border border-[var(--hairline)] bg-[var(--case-card)] p-5 sm:p-6"><p className="font-mono text-xs text-[var(--muted)]">01 / Professional engineering</p><h3 className="mt-3 text-xl font-semibold text-[var(--fg)]">From requirements to production</h3><p className="mt-3">At LHT Learning, I helped deliver enterprise applications serving 100,000+ users, supported six developers, and contributed to architecture, estimation, delivery, and production support. I helped improve engineering practices across multiple projects.</p></article>
          <article className="rounded-2xl border border-[var(--hairline)] bg-[var(--case-card)] p-5 sm:p-6"><p className="font-mono text-xs text-[var(--muted)]">02 / A formative project</p><h3 className="mt-3 text-xl font-semibold text-[var(--fg)]">Turning activity into insight</h3><p className="mt-3">Building a learning analytics dashboard brought together event data, authentication, APIs, and actionable reporting. It deepened my understanding of how architecture and interface decisions shape the usefulness of a product.</p><Link href="/lrs-analytics-case-study/" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[var(--fg)] underline decoration-[var(--accent)] underline-offset-4 focus-visible:outline-2 focus-visible:outline-[var(--accent)]">Read the case study <ArrowRight size={15} aria-hidden="true" /></Link></article>
        </div>
      </div>
      <div className="mt-10 sm:mt-14">
        <div className="flex flex-wrap items-end justify-between gap-3"><h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">Engineering capabilities</h3><p className="text-xs text-[var(--muted)]">Professional experience & ongoing exploration</p></div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map(({icon:Icon,title,detail}) => <article key={title} className="rounded-xl border border-[var(--hairline)] bg-[var(--case-card)] p-5"><Icon size={22} strokeWidth={1.7} aria-hidden="true" className="text-[var(--fg)]" /><h4 className="mt-4 text-base font-semibold">{title}</h4><p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{detail}</p></article>)}
        </div>
      </div>
    </div>
  );
}
