# DISASTER READY

<p align="center">
  <strong>Know the Danger. Make the Decision. Be Prepared.</strong>
</p>

<p align="center">
  <a href="https://disaster-ready-wine.vercel.app/"><img src="https://img.shields.io/badge/🚀_Live_Demo-Open_Disaster_Ready-0f766e?style=for-the-badge" alt="Live Demo" /></a>
  <a href="https://github.com/srijithabhandare-ds/disaster-ready"><img src="https://img.shields.io/badge/GitHub-Source_Code-181717?style=for-the-badge&logo=github" alt="GitHub source code" /></a>
</p>

<p align="center">
  <em>🌐 Explore the live application: <a href="https://disaster-ready-wine.vercel.app/">disaster-ready-wine.vercel.app</a></em>
</p>

![Disaster Ready homepage](docs/screenshots/home-desktop.png)

An India-focused, frontend-only emergency preparedness and disaster decision-training platform. Disaster Ready combines a searchable emergency guide library with interactive simulations designed to help people practise safer decisions before an emergency occurs.

## The Problem

During an emergency, knowing the right advice and being able to act on it under pressure are two different things. People may hesitate, panic, follow unverified instructions, or struggle to make safe decisions when information is incomplete and situations are changing quickly.

Traditional information pages can explain what someone *should* do, but they rarely let people practise making decisions under pressure or understand how those decisions may affect an unfolding situation.

## Our Approach

Disaster Ready brings emergency learning and decision practice together:

- **Learn:** Find structured before, during, and after guidance through a searchable emergency library.
- **Practise:** Experience fictional disaster scenarios, assess changing conditions, and make decisions under time pressure.
- **Reflect:** Review an Incident Report that explains recorded choices, modeled consequences, missed opportunities, and safer alternatives.

The goal is to help people build awareness and practise thoughtful decision-making before an emergency happens.

> **Safety notice:** Disaster Ready is an educational training project, not an emergency dispatch service or a substitute for official instructions, trained responders, or medical professionals. In an immediate emergency in India, call **112**.

## What is included

- **Emergency Help:** Search and browse 46 structured emergency guides across five categories.
- **Interactive Simulations:** Five scenario-specific experiences: Building Fire, Urban Flood, Earthquake, Cyclone, and Crowd Emergency.
- **15-second opening mechanic:** The simulation records whether the participant takes initiative during the deliberately quiet opening phase.
- **Delayed consequence reporting:** Choices are recorded and reconstructed in a final Incident Report rather than receiving immediate right/wrong feedback.
- **Calm Mode:** Reduces or stops decorative motion while the simulation clock and decision logic continue.
- **Safety Library:** Preparedness topics, emergency kits, family plans, evacuation readiness, and first-aid awareness.
- **Regional Safety:** Preparedness information for 28 states and 8 union territories.
- **Judge demonstration tour:** A guided route through major product capabilities.

## Technology

- React 19 and TypeScript
- Vite 8
- React Router
- Tailwind CSS 4
- GSAP and ScrollTrigger
- Motion for React
- Lenis smooth scrolling
- Tabler Icons
- Browser state and local storage for preferences

Build tooling (Vite, Tailwind and TypeScript) is kept in `devDependencies`; the application runtime dependencies are limited to the client-side libraries used by the UI.

The core product is frontend-only. It does not require a backend, database, Gemini API key, or cloud service to run its main features.

## Run locally

**Requirements:** Node.js 20.19+ or 22.12+ (Node.js 22.16+ is a good baseline) and npm.

```bash
npm install
npm run dev
```

Vite starts the development server at `http://localhost:3000` by default.

The first `npm install` generates `package-lock.json`; commit that generated lockfile so installs are reproducible.

## Checks

```bash
npm run test
npm run typecheck
npm run build
npm run preview
```

The tests use Node's built-in test runner and `tsx` to execute TypeScript test files.

## Project structure

```text
src/
├── components/       Shared UI, illustrations, simulation visualisations
├── data/             Emergency guides, regional data, safety library content
├── hooks/            Calm Mode, demo-tour and UI hooks
├── layouts/          Main application shell and navigation
├── pages/            Home, Emergency Help, Simulations, Safety Library, Region, About
└── simulations/
    ├── engine/       Reusable simulation state machine, types, telemetry and tests
    ├── reports/      Incident Report presentation
    └── scenarios/    Scenario-specific decision nodes and consequence data

docs/
├── PROJECT_DOCUMENTATION.md
├── TECHNICAL_REVIEW.md
├── PORTFOLIO_CASE_STUDY.md
└── screenshots/
```

## Simulation flow

1. The participant opens a scenario and starts the run.
2. The first 15 seconds form a quiet observation window.
3. The participant may inspect a subtle environmental cue; this records initiative but does not shorten the 15-second window.
4. If no initiative is recorded, the engine records: **“Waited for someone else to take the lead.”** The run is marked as failed in the Incident Report, even if later decisions are good.
5. The participant navigates scenario-specific dialogue and decisions.
6. The engine stores decision timestamps, delayed consequences, behavioural tags, and safer alternatives.
7. The final report reconstructs the choices and explains learning points.
8. Replay creates a fresh simulation state.

## Testing and safety limitations

The guide catalogue contains 46 structured entries and names official organisations/documents as references. Those names are not a substitute for directly linked, versioned source citations or expert review. Before public deployment, review safety-critical medical, fire, chemical, electrical, flood, and rescue guidance with qualified subject-matter reviewers and attach direct official source URLs and review dates.

The regional profiles provide general preparedness context. They are not live alerts, hazard forecasts, or a substitute for local authority information.

## Achievement

<p align="center">
  <img src="https://img.shields.io/badge/PIXELCRAFT-RUNNER--UP%20%7C%202ND%20PLACE-f4b942?style=for-the-badge" alt="PixelCraft Runner-Up — 2nd Place" />
</p>

**Recognised as Runner-Up (2nd Place) at PixelCraft** for our disaster preparedness and interactive decision-training project.

## Project documentation

- [Project overview and architecture](docs/PROJECT_DOCUMENTATION.md)
- [Technical review and known limitations](docs/TECHNICAL_REVIEW.md)
- [Portfolio case study](docs/PORTFOLIO_CASE_STUDY.md)

Selected screenshots from the submitted build are available in [`docs/screenshots`](docs/screenshots). They document the competition submission UI; they are not a claim that every screen has been re-tested in the current local environment.

## License and attribution

No project-level license has been selected yet. Third-party libraries and assets remain subject to their respective upstream licenses. Review asset attribution and choose a project license before public redistribution.
