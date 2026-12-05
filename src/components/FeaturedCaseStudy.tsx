import Link from "next/link";
import { ArrowRight, ArrowUpRight, type LucideIcon } from "lucide-react";

type FeatureLink = { label: string; href: string; external?: boolean; ariaLabel?: string };
type Props = {
  title: string;
  category: string;
  icon: LucideIcon;
  context: string;
  description: string;
  note: string;
  primary: FeatureLink;
  secondary: FeatureLink;
};

export default function FeaturedCaseStudy({ title, category, icon: Icon, context, description, note, primary, secondary }: Props) {
  const link = (action: FeatureLink, solid: boolean) => {
    const style = "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-center text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] " + (solid ? "bg-[var(--accent)] text-[#121212] hover:brightness-110" : "border border-[var(--hairline)] text-[var(--fg)] hover:border-[var(--accent)]");
    const body = <>{action.label}{action.external ? <ArrowUpRight size={16} aria-hidden="true" /> : <ArrowRight size={16} aria-hidden="true" />}</>;
    return action.external ? <a href={action.href} target="_blank" rel="noopener noreferrer" aria-label={action.ariaLabel} className={style}>{body}</a> : <Link href={action.href} aria-label={action.ariaLabel} className={style}>{body}</Link>;
  };
  return (
    <article data-featured-case-study className="flex h-full min-w-0 flex-col rounded-2xl border border-[var(--hairline)] bg-[var(--case-card)] p-5 shadow-sm sm:p-6">
      <div className="flex items-start gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-[var(--hairline)] bg-[var(--accent)]/10 text-[var(--fg)]"><Icon size={20} strokeWidth={1.7} aria-hidden="true" /></span>
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-[.12em] text-[var(--fg)]">{category}</p>
          <p className="mt-1 text-xs text-[var(--muted)]">{context}</p>
        </div>
      </div>
      <h3 className="mt-5 text-xl font-semibold leading-tight tracking-tight text-[var(--fg)] sm:text-2xl">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-[var(--muted)] sm:text-base">{description}</p>
      <p className="mt-3 text-xs leading-relaxed text-[var(--muted)] sm:text-sm">{note}</p>
      <div className="mt-auto pt-5">
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          {link(primary, true)}
          {link(secondary, false)}
        </div>
      </div>
    </article>
  );
}
