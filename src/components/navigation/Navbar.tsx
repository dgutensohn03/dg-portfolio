"use client";

import { useRef, useState } from "react";
import { Home, User, Folder, Mail, Settings, BookOpen, type LucideIcon } from "lucide-react";
import Monogram from "../Monogram";
import SettingsMenu from "./SettingsMenu";
import { useTheme } from "../ThemeProvider";
import { SectionId } from "../../hooks/useActiveSection";

interface NavbarProps {
  active: SectionId;
  scrollToId: (id: SectionId) => void;
  variant?: "underline" | "default";
}

const sections: { id: SectionId; icon: LucideIcon; label: string }[] = [
  { id: "home", icon: Home, label: "Home" },
  { id: "about", icon: User, label: "About" },
  { id: "projects", icon: Folder, label: "Projects" },
  { id: "learn", icon: BookOpen, label: "Learn" },
  { id: "contact", icon: Mail, label: "Contact" },
];

export default function Navbar({ active, scrollToId }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const gearRef = useRef<HTMLButtonElement>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const control = "flex h-11 min-w-11 shrink-0 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-xl motion-safe:transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]";
  const inactive = "text-[var(--muted)] hover:bg-[var(--fg)]/5 hover:text-[var(--fg)]";
  const selected = "bg-[var(--accent)]/10 text-[var(--accent)]";

  return (
    <header className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl" data-portfolio-navbar>
      <div className={`flex items-center justify-between gap-1 rounded-2xl border px-2 py-1.5 sm:gap-3 sm:px-5 sm:py-2 backdrop-blur-2xl shadow-[0_12px_36px_rgba(0,0,0,0.14)] ${theme === "light" ? "border-white/50 bg-white/75" : "border-neutral-700/50 bg-neutral-800/85"}`}>
        <div className="hidden min-[360px]:flex shrink-0 items-center justify-center [&>div]:!h-8 [&>div]:!w-8 [&>div]:!text-sm sm:[&>div]:!h-10 sm:[&>div]:!w-10 sm:[&>div]:!text-base">
          <Monogram />
        </div>

        <div role="navigation" aria-label="Portfolio sections" className="flex min-w-0 flex-1 items-center justify-center gap-0.5 sm:gap-2">
          {sections.map(({ id, icon: Icon, label }) => {
            const isActive = active === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => scrollToId(id)}
                aria-current={isActive ? "location" : undefined}
                className={`${control} w-11 sm:w-[52px] ${isActive ? selected : inactive}`}
              >
                <Icon aria-hidden="true" className="size-[17px] sm:size-[19px]" strokeWidth={1.7} />
                <span className="text-[10px] leading-none font-medium">{label}</span>
              </button>
            );
          })}
        </div>

        <button
          ref={gearRef}
          type="button"
          aria-label="Settings"
          aria-expanded={settingsOpen}
          onClick={() => setSettingsOpen(p => !p)}
          className={`${control} w-11 ${settingsOpen ? selected : inactive}`}
        >
          <Settings aria-hidden="true" className="size-[17px] sm:size-[19px]" strokeWidth={1.7} />
          <span aria-hidden="true" className="text-[10px] leading-none font-medium">Settings</span>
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
