"use client";

import { useRef, useState } from "react";
import { House, UserRound, Layers, Mail, Settings2, BookOpen, type LucideIcon } from "lucide-react";
import SettingsMenu from "./SettingsMenu";
import { useTheme } from "../ThemeProvider";
import { SectionId } from "../../hooks/useActiveSection";

interface NavbarProps {
  active: SectionId;
  scrollToId: (id: SectionId) => void;
  variant?: "underline" | "default";
}

const sections: { id: SectionId; icon: LucideIcon; label: string }[] = [
  { id: "home", icon: House, label: "Home" },
  { id: "about", icon: UserRound, label: "About" },
  { id: "projects", icon: Layers, label: "Projects" },
  { id: "learn", icon: BookOpen, label: "Learn" },
  { id: "contact", icon: Mail, label: "Contact" },
];

export default function Navbar({ active, scrollToId }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const gearRef = useRef<HTMLButtonElement>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const control = "relative flex h-11 min-w-11 cursor-pointer items-center justify-center rounded-[13px] motion-safe:transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]";
  const inactive = "text-[var(--muted)] hover:bg-[var(--fg)]/5 hover:text-[var(--fg)]";
  const selected = "bg-[var(--accent)]/10 text-[var(--fg)]";

  return (
    <header
      className="fixed top-[max(12px,env(safe-area-inset-top))] left-1/2 z-50 w-[calc(100%_-_16px)] max-w-[440px] -translate-x-1/2 md:top-6 md:w-[calc(100%_-_48px)] md:max-w-[740px]"
      data-portfolio-navbar
    >
      <div className={`flex items-center gap-1 rounded-[20px] border p-1.5 backdrop-blur-xl md:gap-3 md:rounded-full md:px-2 md:py-1.5 ${theme === "light" ? "border-white/80 bg-white/90 shadow-[0_8px_32px_rgba(15,23,42,0.10),0_1px_3px_rgba(15,23,42,0.05)]" : "border-white/10 bg-neutral-900/90 shadow-[0_8px_32px_rgba(0,0,0,0.28)]"}`}>
        <div className="hidden shrink-0 items-center gap-2 pl-1.5 md:flex" aria-label="Daniel Gutensohn">
          <span className="flex size-9 items-center justify-center rounded-full border border-[var(--hairline)] bg-[var(--fg)]/[0.04] text-[13px] font-bold tracking-[-0.06em] text-[var(--fg)]">
            DG<span aria-hidden="true" className="ml-0.5 text-[var(--accent)]">.</span>
          </span>
          <span className="hidden text-xs font-semibold tracking-tight text-[var(--fg)] lg:inline">Portfolio</span>
        </div>

        <div role="navigation" aria-label="Portfolio sections" className="grid min-w-0 flex-1 grid-cols-5 gap-0.5 md:gap-1">
          {sections.map(({ id, icon: Icon, label }) => {
            const isActive = active === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => scrollToId(id)}
                aria-current={isActive ? "location" : undefined}
                className={`${control} flex-col gap-1 md:flex-row md:gap-1.5 md:rounded-full md:px-2 ${isActive ? selected : inactive}`}
              >
                <Icon aria-hidden="true" className={`size-[17px] shrink-0 md:size-[16px] ${isActive ? "text-[var(--accent)]" : ""}`} strokeWidth={1.8} />
                <span className={`text-[10px] leading-none md:text-xs ${isActive ? "font-semibold" : "font-medium"}`}>{label}</span>
                {isActive && <span aria-hidden="true" className="absolute bottom-[3px] left-1/2 h-0.5 w-3 -translate-x-1/2 rounded-full bg-[var(--accent)] md:hidden" />}
              </button>
            );
          })}
        </div>

        <div className="h-6 w-px shrink-0 bg-[var(--hairline)]" aria-hidden="true" />
        <button
          ref={gearRef}
          type="button"
          aria-label="Settings"
          aria-expanded={settingsOpen}
          onClick={() => setSettingsOpen(p => !p)}
          className={`${control} w-11 shrink-0 flex-col gap-1 md:rounded-full ${settingsOpen ? selected : inactive}`}
        >
          <Settings2 aria-hidden="true" className={`size-[17px] md:size-[19px] ${settingsOpen ? "text-[var(--accent)]" : ""}`} strokeWidth={1.8} />
          <span aria-hidden="true" className="text-[10px] leading-none font-medium md:hidden">Settings</span>
        </button>

        <SettingsMenu
          open={settingsOpen}
          onClose={() => setSettingsOpen(false)}
          anchorRef={gearRef}
          theme={theme}
          toggleTheme={toggleTheme}
          width={225}
        />
      </div>
    </header>
  );
}
