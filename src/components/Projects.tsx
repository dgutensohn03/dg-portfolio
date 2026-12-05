"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import projects, { Project } from "../data/projects";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";


const insuranceOperations: Project = {
  id: "insurance-operations",
  title: "InsureOps — Insurance Operations Platform",
  role: "Full-Stack .NET Engineer",
  shortDescription:
    "A fictional insurance operations platform with editable policies and claims, stable customer relationships, recoverable lifecycle actions, and derived portfolio metrics.",
  description:
    "Designed and built a full-stack insurance operations product with Blazor WebAssembly, modern C#, ASP.NET Core APIs, typed service boundaries, migration-managed SQLite, transactional record history, revision-aware edits, responsive workflows, and automated verification.",
  problem:
    "Operational insurance data spans related customers, policies, claims, lifecycle states, and portfolio metrics. The challenge was to make those relationships understandable and maintainable without reducing the experience to a static dashboard.",
  solution:
    "Built an interactive operations application where users can create and maintain records, archive and restore history, inspect operational detail, and see derived portfolio metrics recalculate from the same underlying domain data.",
  tech: ["C#", ".NET", "Blazor WebAssembly", "ASP.NET Core", "REST APIs", "EF Core", "SQLite", "xUnit", "Playwright", "GitHub Actions"],
  architecture: [
    "Blazor WebAssembly component UI with typed service abstraction",
    "ASP.NET Core minimal API with dependency injection and repository boundaries",
    "Shared domain models and stable customer IDs across client and API projects",
    "Migration-managed SQLite with transactional audit events and optimistic concurrency",
    "Demo data provider for static GitHub Pages deployment",
    "Automated unit, real HTTP integration, browser and deployment pipeline"
  ],
  highlights: [
    "Editable claim, policy, and customer workflows with controlled business identifiers",
    "Recoverable archive and restore lifecycle for claims and customers",
    "Record activity timeline and revision conflict handling",
    "Calculated premium, exposure, workload, and loss-ratio portfolio signals",
    "Keyboard-aware dialogs, focus management, scroll locking, responsive layouts, and reduced-motion support",
    "Cross-browser Playwright coverage for operational workflows"
  ],
  impact: [
    "Demonstrates end-to-end .NET product architecture rather than isolated UI examples",
    "Connects record mutations to derived operational metrics and downstream views",
    "Makes production tradeoffs explicit without presenting demo constraints as production capabilities"
  ],
  keyTakeaways: [
    "Domain lifecycle matters as much as CRUD in operational software",
    "Derived metrics should come from the same source data users maintain",
    "A typed service boundary lets the UI run against either a demo provider or an ASP.NET Core API",
    "Accessibility and automated verification belong in the architecture, not at the end"
  ],
  link: "/insurance-operations/",
  demo: "https://dgutensohn03.github.io/dotnet-insurance-dashboard/",
  github: "https://github.com/dgutensohn03/dotnet-insurance-dashboard",
  image: "./images/projects/insurance/insureops-dashboard-card.svg",
  featured: true,
  category: "enterprise",
  tags: [".NET", "C#", "Blazor", "ASP.NET Core", "Full-Stack", "Insurance", "Playwright"]
};

const aiLifecycle: Project = {
  id: "ai-assisted-lifecycle",
  title: "AI-Assisted Engineering Across the Project Lifecycle",
  client: "Independent project · High Colorado",
  role: "Software Engineer",
  shortDescription: "An agentic engineering workflow for designing, implementing, testing and reviewing a reliable route-persistence feature.",
  description: "Investigated, scoped, implemented and verified a route-persistence feature while retaining ownership of engineering decisions.",
  tech: ["TypeScript", "React", "AI-assisted development", "Playwright", "Automated testing"],
  architecture: ["Typed persistence boundary", "Explicit shared URL precedence", "Unit and browser verification"],
  highlights: ["Lifecycle: investigate, plan, build, verify, review", "Five documented unit tests, two browser flows and four checks"],
  link: "/ai-assisted-lifecycle/",
  github: "https://github.com/dgutensohn03/High-Colorado",
  image: "./images/projects/ai-lifecycle.svg",
  category: "enterprise",
  featured: true,
  tags: ["AI", "Engineering workflow", "Verification"]
};

export default function Projects() {
  const [modalProject, setModalProject] = useState<string | null>(null);
  const lrs = projects.find(p => p.id === "learning-analytics-platform");
  const allProjects = [...(lrs ? [{ ...lrs, demo: "https://dgutensohn03.github.io/LRS-Analytics/", shortDescription: "A professional analytics platform with React and TypeScript architecture, reusable charts and data filtering. The public demo uses synthetic records." }] : []), aiLifecycle, ...projects.filter(p => p.id === "propertyops"), insuranceOperations, ...projects.filter(p => p.id !== "propertyops" && p.id !== "learning-analytics-platform")];

  const openModal = (id: string) => setModalProject(id);
  const closeModal = () => setModalProject(null);

  return (
    <div className="w-full flex justify-center">
      <div className="w-full max-w-5xl flex flex-col">
        <div className="mb-12">
          <h2 className="text-4xl md:text-4xl font-semibold mb-4 text-[var(--fg)]">
            Enterprise Platforms & Solutions
          </h2>
          <p className="text-lg text-[var(--muted)] leading-relaxed">
            A selection of platforms, dashboards, and interactive systems I’ve designed and built to support complex workflows and enterprise users. Each project demonstrates scalable architecture, maintainable code, and intuitive experiences optimized for performance, accessibility, and real-world impact.
          </p>
          <p className="text-sm text-[var(--muted)] mt-2 opacity-80">
            From full-stack operational systems and analytics dashboards to scenario-driven engines, I focus on simplifying complex workflows, enabling useful insights, and building products that can evolve.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6">
          {allProjects.map((project) => (
            <div key={project.id} className="w-full min-w-0 sm:w-auto">
              <ProjectCard project={project} openModal={() => openModal(project.id)} />
            </div>
          ))}
        </div>

        <AnimatePresence>
          {modalProject && (
            <ProjectModal
              key={modalProject}
              project={allProjects.find((p) => p.id === modalProject)!}
              onClose={closeModal}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
