"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { ArrowDownRight, ArrowRight, Github, Linkedin, Mail, BriefcaseBusiness, Layers3, Database, ShieldCheck, Workflow } from "lucide-react";

const disciplines = [
  { icon: Layers3, label: "Frontend architecture", detail: "React · TypeScript · Design systems" },
  { icon: Database, label: "Full-stack & data", detail: "APIs · Identity · Analytics" },
  { icon: ShieldCheck, label: "Engineering quality", detail: "Accessibility · Testing · Reliability" },
  { icon: Workflow, label: "Emerging technology", detail: "AI-assisted engineering · Data platforms" },
];
const stats = [
  { value: "10+", label: "Years of technology experience" },
  { value: "100,000+", label: "Users served by enterprise applications" },
  { value: "6", label: "Developers supported and guided" },
];

export default function Hero({ onExplore }: { onExplore: () => void }) {
  const reduced = useReducedMotion();
  return (
    <div data-section="home" className="w-full">
      <motion.div initial={reduced ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : .5 }} className="grid gap-9 lg:grid-cols-[1.2fr_.8fr] lg:items-center lg:gap-12">
        <div className="min-w-0">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[.16em] text-[var(--muted)]"><span className="h-px w-7 bg-[var(--accent)]" /> Daniel Gutensohn · Colorado</p>
          <h1 className="mt-5 text-[clamp(2.55rem,6vw,5.75rem)] font-semibold leading-[1.02] tracking-[-.055em] text-[var(--fg)]">Senior Software<br className="hidden sm:block" /> Engineer<span className="text-[var(--accent)]">.</span></h1>
          <div className="mt-4 min-h-8 text-lg font-medium text-[var(--fg)] sm:text-xl" aria-hidden="true">
            {reduced ? "Frontend Architecture · Full-Stack Systems" : <TypeAnimation sequence={["Frontend Architecture", 2000, "Full-Stack Systems", 2000, "Data & Analytics", 2000, "AI-Assisted Engineering", 2000]} wrapper="span" speed={50} repeat={Infinity} />}
          </div>
          <p className="sr-only">Frontend architecture, full-stack systems, data and analytics, AI-assisted engineering.</p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">I design and build reliable software that makes complex systems simpler, more accessible, and more useful. I bring a hands-on approach to architecture, delivery, and technical leadership.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button type="button" onClick={onExplore} className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[#121212] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]">Explore my work <ArrowDownRight size={17} aria-hidden="true" /></button>
            <Link href="/experience/" className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-[var(--hairline)] bg-[var(--case-card)] px-5 py-3 text-sm font-semibold hover:border-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]">Experience <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
          <div className="mt-5 flex flex-wrap gap-1">
            {[{icon:Github,label:"GitHub",href:"https://github.com/dgutensohn03"},{icon:Linkedin,label:"LinkedIn",href:"https://www.linkedin.com/in/daniel-gutensohn-a2860a71"},{icon:Mail,label:"Contact",href:"mailto:dgutensohn@icloud.com"}].map(({icon:Icon,label,href}) => <a key={label} href={href} target={label === "Contact" ? undefined : "_blank"} rel={label === "Contact" ? undefined : "noopener noreferrer"} className="inline-flex min-h-11 items-center gap-2 rounded-lg px-2.5 text-xs font-medium text-[var(--muted)] hover:text-[var(--fg)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"><Icon size={17} aria-hidden="true" />{label}</a>)}
          </div>
        </div>
        <aside aria-label="Engineering disciplines" className="rounded-2xl border border-[var(--hairline)] bg-[var(--case-card)] p-5 sm:p-6 shadow-sm">
          <p className="flex items-center justify-between gap-3 text-xs font-semibold uppercase tracking-[.14em] text-[var(--muted)]"><span>Engineering disciplines</span><BriefcaseBusiness size={17} aria-hidden="true" /></p>
          <div className="mt-4 grid gap-1">
            {disciplines.map(({icon:Icon,label,detail},i) => <div key={label} className="flex min-w-0 items-center gap-3 border-t border-[var(--hairline)] py-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-[var(--hairline)] bg-[var(--accent)]/10 text-[var(--fg)]"><Icon size={19} strokeWidth={1.7} aria-hidden="true" /></span>
              <div className="min-w-0 flex-1"><p className="text-sm font-semibold">{label}</p><p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">{detail}</p></div>
              <span aria-hidden="true" className="font-mono text-xs text-[var(--muted)]">0{i+1}</span>
            </div>)}
          </div>
        </aside>
      </motion.div>
      <div data-career-stats className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--hairline)] sm:grid-cols-3 lg:mt-12">
        {stats.map(({value,label}) => <div key={label} className="flex items-center gap-4 bg-[var(--case-card)] px-5 py-4 sm:block sm:p-5"><p className="min-w-[5.5rem] font-mono text-2xl font-semibold tracking-tight text-[var(--fg)] sm:text-3xl">{value}<span className="text-[var(--accent)]">.</span></p><p className="text-xs leading-relaxed text-[var(--muted)] sm:mt-2 sm:text-sm">{label}</p></div>)}
      </div>
    </div>
  );
}
