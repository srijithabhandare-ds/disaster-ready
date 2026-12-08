# DISASTER READY — Portfolio Case Study

> **PixelCraft competition: 2nd place**

## Overview

Disaster Ready is an India-focused emergency preparedness and disaster decision-training platform. It combines a searchable library of 46 emergency guides with five interactive disaster simulations that record decisions and explain modeled consequences in a final Incident Report.

**Tagline:** Know the Danger. Make the Decision. Be Prepared.

## The problem

People may have read emergency advice but still hesitate, follow unverified instructions, panic, or make unsafe decisions when an incident develops. A conventional information page does not let users practise how they respond to uncertainty and social pressure.

## The solution

Disaster Ready pairs two experiences:

1. **Find guidance:** Search for an emergency and read structured before/during/after safety information.
2. **Practise decisions:** Enter a fictional scenario, encounter dialogue and time pressure, make choices, then review a chronological Incident Report.

The experience is designed for education and practice. It is not an emergency dispatch service, live hazard monitor or substitute for official instructions.

## Core features

- 46 structured emergency guides across natural, industrial, transport/public, biological/public-health, and medical categories.
- Five distinct simulations: Building Fire, Urban Flood, Earthquake, Cyclone, and Crowd Emergency.
- A deliberate 15-second opening observation phase.
- Misleading-authority dialogue and ethically difficult decision points.
- A countdown and environmental danger telemetry.
- Delayed consequence recording and chronological incident reports.
- Calm Mode and reduced-motion support.
- Safety Library and 36 state/UT regional profiles.
- A guided judge-demo tour.

## Selected interface captures

### Homepage

![Disaster Ready homepage](screenshots/home-desktop.png)

### Emergency Help

![Emergency Help library](screenshots/emergency-help.png)

### Interactive simulation

![Urban Flood simulation](screenshots/simulation-urban-flood.png)

### Incident Report

![Final Incident Report](screenshots/incident-report.png)

### Calm Mode

![Calm Mode enabled](screenshots/calm-mode.png)

### Regional Safety

![Regional Safety page](screenshots/regional-safety.png)

## Technical approach

- React + TypeScript for the component-driven application.
- Vite for development and production builds.
- React Router for page navigation.
- Tailwind CSS for utility styling, with custom CSS for bespoke visual treatments.
- GSAP + ScrollTrigger for selected scroll-driven effects.
- Motion for React for component-level motion.
- Lenis for smooth scrolling, disabled in Calm Mode.
- A reusable TypeScript simulation engine separated from scenario data and UI rendering.
- Typed, data-driven emergency guide and regional catalogues.

## Architecture decisions

### Reusable simulation engine

Rather than implementing five unrelated mini-games, the project uses a common simulation model: `intro` → `opening_15s` → `active` → `report`. Each scenario defines its own nodes, dialogue, choices, consequences and behavioural tags. The shared engine records decisions and generates a report.

### Separate environmental presentation from simulation state

The scenario scene components and particle canvas present visual changes. The simulation engine owns time, choices, consequence state and report data. Calm Mode can therefore stop decorative motion without stopping the simulation clock.

### Structured emergency guide data

Guide content is stored as TypeScript data and rendered by shared pages. This avoids maintaining 46 separate UI implementations.

## Personal contribution

**Complete this section before publishing:**

- My role: [Describe your exact role]
- Features I personally designed or implemented: [List verified contributions]
- Technical decisions I owned: [List]
- Team collaboration: [Describe the team and division of work]

Do not claim responsibility for parts built by other team members or AI tools. Be specific about what you designed, implemented, tested and presented.

## Outcome

**PixelCraft — 2nd place.**

The project demonstrated a broad frontend product concept combining emergency information architecture, scenario-based interaction, stateful simulation logic, accessibility controls and regional context.

## What I would improve next

- Add direct, versioned government source URLs and last-reviewed dates to every guide.
- Arrange qualified review for medical, rescue, chemical, electrical and other high-risk guidance.
- Strengthen simulation outcome rules so opening inaction always produces failure as required.
- Keep the 15-second opening duration intact even if the user inspects the environment early.
- Clarify the difference between actual elapsed simulation time and modeled decision delay.
- Add browser-based tests covering the full user journey and Calm Mode.
- Capture new screenshots after the improved build passes tests and production build.

## Repository setup

See the root [`README.md`](../README.md) for installation, development, test, typecheck and production build commands.
