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
  { value: "100,000+", label: "Estimated enterprise application users" },
  { value: "Global", label: "Multinational enterprise clients" },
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
          <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-0">
            <button type="button" onClick={onExplore} className="portfolio-link portfolio-link-primary">Explore my work <ArrowDownRight size={17} aria-hidden="true" /></button>
            <Link href="/experience/" className="portfolio-link portfolio-link-secondary">View experience <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-0">
            {[{icon:Github,label:"GitHub",href:"https://github.com/dgutensohn03"},{icon:Linkedin,label:"LinkedIn",href:"https://www.linkedin.com/in/daniel-gutensohn-a2860a71"},{icon:Mail,label:"Contact",href:"mailto:dgutensohn@icloud.com"}].map(({icon:Icon,label,href}) => <a key={label} href={href} target={label === "Contact" ? undefined : "_blank"} rel={label === "Contact" ? undefined : "noopener noreferrer"} className="portfolio-link portfolio-link-secondary"><Icon size={17} aria-hidden="true" />{label}</a>)}
          </div>
        </div>
        <aside aria-label="Engineering disciplines" className="border-t border-[var(--hairline)] pt-5 lg:border-t-0 lg:border-l lg:pl-8">
          <p className="flex items-center justify-between gap-3 text-xs font-semibold uppercase tracking-[.14em] text-[var(--muted)]"><span>Engineering disciplines</span><BriefcaseBusiness size={17} aria-hidden="true" /></p>
          <div className="mt-4 grid gap-1">
            {disciplines.map(({icon:Icon,label,detail},i) => <div key={label} className="flex min-w-0 items-center gap-3 border-t border-[var(--hairline)] py-4">
              <span className="grid size-8 shrink-0 place-items-center text-[var(--muted)]"><Icon size={19} strokeWidth={1.7} aria-hidden="true" /></span>
              <div className="min-w-0 flex-1"><p className="text-sm font-semibold">{label}</p><p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">{detail}</p></div>
              <span aria-hidden="true" className="text-xs tabular-nums text-[var(--muted)]">0{i+1}</span>
            </div>)}
          </div>
        </aside>
      </motion.div>
      <div data-career-stats className="mt-8 grid grid-cols-1 divide-y divide-[var(--hairline)] border-y border-[var(--hairline)] sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:mt-12">
        {stats.map(({value,label}) => <div key={label} className="grid grid-cols-[minmax(7.5rem,auto)_1fr] items-center gap-3 py-4 sm:block sm:px-5 sm:py-5"><p className="career-stat-value text-[var(--fg)]">{value}</p><p className="text-sm leading-relaxed text-[var(--muted)] sm:mt-2">{label}</p></div>)}
      </div>
    </div>
  );
}
