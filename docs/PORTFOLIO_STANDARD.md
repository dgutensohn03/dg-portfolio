# Portfolio Engineering Standard 1.0

## Purpose
Present a coherent engineering portfolio without forcing unrelated products into one visual identity. Independent prototypes, client work and public reconstructions must be distinguished. Never expose client source or real private data without permission.

## Flagship project checklist
- An actual product screenshot; descriptive title, problem, role and stack.
- Direct paths to live demo, standalone case study and public source where authorized.
- Case study: context, product walkthrough, architecture, engineering decisions, testing evidence, limitations and further reading. Cross-link the portfolio, application and source.
- README: summary, quick links, preview, capabilities, architecture, setup, verification, data/privacy, tradeoffs, scope. Add API and data-model sections only if relevant.
- Preserve existing product design language. Use readable typography, keyboard focus, meaningful button labels, mobile layouts and reduced-motion behavior.
- Verify builds and deployed routes; document missing coverage. Actual screenshots must not be described as mockups or vice versa.
- Explicitly distinguish deployed services, local prototypes and planned infrastructure.
- No unsupported business impact, compliance, performance or production-readiness claims.

## Tiering
Flagships: PropertyOps, InsureOps, LRS Analytics, High Colorado and Satellite Ops (after completeness review).
Specialized: Pathfinder, Resume Builder, Neon Apex, Arcade Alley and Frontend Code Simulation. Use a focused README, demonstration and relevant testing/technical notes.
Historical/client: retain history, check ownership and confidentiality, do not automatically archive or change visibility.

## Change process
Read actual implementation and existing documentation. Preserve useful details. Review the diff, test affected runtime, publish and inspect current workflow results. Do not pin or promote unfinished projects without verifying scope. Keep version history separate from the current product overview.

## Automated export and browser contract
Deployment checks the exported route files and InsureOps preview asset, then serves the candidate export at its actual Pages base path and uses Chromium to verify the hydrated homepage's flagship links, InsureOps card image, case study and technical deep dive. The theme provider does not render content before hydration, so raw HTML link checks would give false failures. This check tests the exact candidate before publication, not an older hosted version. External destination uptime, comprehensive accessibility and visual quality remain separate checks.
