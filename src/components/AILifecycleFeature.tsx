"use client";

import { Bot } from "lucide-react";
import FeaturedCaseStudy from "./FeaturedCaseStudy";

export default function AILifecycleFeature() {
  return <FeaturedCaseStudy
    icon={Bot}
    category="Engineering case study"
    context="Independent engineering · High Colorado"
    title="AI-Assisted Engineering Across the Project Lifecycle"
    description="How I investigated, scoped, implemented, tested, and reviewed a route-persistence feature using an agentic workflow while retaining ownership of engineering decisions."
    note="Verification: 5 unit tests, 2 browser flows and 4 checks documented in the case study."
    primary={{ label: "Read the case study", href: "/ai-assisted-lifecycle/", ariaLabel: "Read the AI-assisted engineering lifecycle case study" }}
    secondary={{ label: "View repository", href: "https://github.com/dgutensohn03/High-Colorado", external: true }}
  />;
}
