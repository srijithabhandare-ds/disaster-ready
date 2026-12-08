# Project Documentation — DISASTER READY

## 1. Product summary

**DISASTER READY** is an India-focused, frontend-only emergency preparedness and disaster decision-training application. It serves two complementary needs: quick access to structured emergency guidance and practice through fictional, scenario-based simulations.

**Tagline:** Know the Danger. Make the Decision. Be Prepared.

**Competition result:** PixelCraft — 2nd place (as reported by the project owner).

## 2. Product goals

1. Help users find emergency-specific information in plain language.
2. Explain preparedness and response actions in before/during/after groupings.
3. Let users practise decision-making in realistic but fictional emergency scenarios.
4. Reveal the user's recorded decisions and modeled consequences in a final report.
5. Respect users who need reduced motion through Calm Mode.
6. Provide broad India-focused regional preparedness information.

This application is educational. It does not dispatch emergency services, detect real incidents, provide live hazard prediction, or replace emergency authorities or medical professionals. The India emergency number 112 is presented as a phone action, not an automatic dispatch mechanism.

## 3. Application map

| Route | Page / module | Responsibility |
|---|---|---|
| `/` | Home | Product introduction, featured guides, featured simulations, regional highlights |
| `/emergency-help` | Emergency Help | Search and filter the 46-guide catalogue |
| `/emergency-help/:slug` | Emergency Guide | Detailed guide for one emergency |
| `/simulations` | Simulation Centre | Browse five interactive simulations |
| `/simulations/:id` | Simulation Runner | Run a scenario, record decisions, show the report |
| `/safety-library` | Safety Library | Preparedness modules and learning resources |
| `/regional-safety` | Regional Safety | Browse 36 state/UT profiles |
| `/about` | About | Product purpose and context |
| `*` | Not Found | Recovery navigation |

The shared `MainLayout` supplies navigation, the 112 phone link, Calm Mode, mobile navigation, footer, and scrolling behaviour. `AppErrorBoundary` provides a recovery view if a rendering error is thrown.

## 4. Emergency guide catalogue

The catalogue is stored as typed data in `src/data/emergencyGuides/` and assembled by `index.ts`.

| Data file | Category | Entries |
|---|---|---:|
| `categoryA.ts` | Natural disasters | 13 |
| `categoryB.ts` | Human-made and industrial disasters | 11 |
| `categoryC.ts` | Transport and public emergencies | 7 |
| `categoryD.ts` | Biological and public-health emergencies | 4 |
| `categoryE.ts` | Medical and personal emergencies | 11 |
| **Total** | **Five categories** | **46** |

Each `EmergencyGuide` includes a numeric ID, slug, title, category, description, keywords, recognition guidance, before/during/after sections, actions to avoid, support for helping others, emergency contact information, named official references, and related guide slugs. Some entries also have shared-protocol links or expert-review notes.

The automated catalogue test checks that there are 46 entries, IDs and slugs are unique, categories exist, shared protocol links resolve, and search works for specific terms/categories. It does not prove the medical or disaster guidance is factually correct. Direct source links, source publication dates, last-reviewed dates, and qualified content review remain publication requirements.

## 5. Simulation catalogue

The scenario definitions are in `src/simulations/scenarios/`:

- `buildingFire.ts`
- `urbanFlood.ts`
- `earthquake.ts`
- `cyclone.ts`
- `crowdEmergency.ts`

`index.ts` exports all five scenarios and provides lookup by scenario ID.

Each scenario contains:
- ID, title, location and setting.
- Summary and focus skills.
- Total duration and opening duration.
- An opening environmental hotspot.
- A first decision-node ID.
- Scenario-specific nodes and choices.
- Dialogue, including at least one misleading-authority interaction.
- Modeled consequence text, delay, danger delta and behavioural tags.
- Safer alternatives and missed opportunities.
- Lessons and a named official-source description.

### Simulation lifecycle

`SimulationPhase` values are `intro`, `opening_15s`, `active`, and `report`.

1. `createInitialSimulationState()` prepares an unstarted run.
2. `startSimulation()` starts a new run in `opening_15s`.
3. `tickSimulationSecond()` updates elapsed time, remaining time, ambient danger and the opening countdown.
4. `triggerOpeningInitiative()` records a proactive inspection of the subtle opening hotspot.
5. `submitSimulationDecision()` validates the selected choice, records a `DecisionRecord`, updates internal behavioural/risk state and advances to the next node.
6. `generateIncidentReport()` derives the final outcome, timeline, delays, missed opportunities, safer alternatives, behavioural assessment and lessons.
7. Replay calls `startSimulation()` to create a new state rather than reusing the previous report state.

### Delayed consequences

The engine records each choice's consequence, delay addition, danger delta, tags, missed opportunity and safer alternative. The user interface avoids immediate correct/incorrect feedback. Environmental danger is calculated from scenario time and accumulated risk exposure, not a direct correctness banner.

Modeled decision delays are accumulated into the report as `totalDelaySeconds`; they are not currently added to the wall-clock countdown. This is a known modeling simplification and should be clearly explained or redesigned before presenting the timer as a direct simulation of real-world elapsed consequence time.

### Opening window

The first 15 seconds are the defining mechanic. A subtle environmental hotspot can be inspected during the quiet phase. That action records initiative; it does not itself shorten the 15-second window. If the participant takes no initiative before the full window ends, the engine records **“Waited for someone else to take the lead.”** The final report must explicitly mark this as failure, irrespective of later optimal choices or eventual time expiry.

## 6. Simulation telemetry and visuals

`telemetryHelpers.ts` derives qualitative state from the current scenario and decisions. The visual layer is split into:

- `SimulationEnvironmentScene.tsx` — chooses the scenario scene and manages pointer parallax.
- Individual scene components for fire, flood, earthquake, cyclone and crowd emergency.
- `WeatherParticleCanvas.tsx` — draws lightweight environmental particles.
- `SimulationTelemetryPanel.tsx` — shows environmental telemetry.
- `SimulationTimelineBar.tsx` — shows scenario stage progression.

The simulation visual system is distinct from the decision engine. The countdown and decision processing use React state and a one-second interval; visual effects are not the source of truth for simulation timing.

## 7. Calm Mode and accessibility

`useCalmMode.tsx` stores the user preference in local storage and respects `prefers-reduced-motion` unless the user has explicitly overridden the setting. `MainLayout` removes Lenis smooth scrolling when Calm Mode is enabled. Simulation scenes gate CSS animations and GSAP transitions; the particle canvas stops its animation loop; Motion receives a reduced-motion configuration.

The one-second simulation ticker is independent of Calm Mode. Calm Mode does not pause the simulation timer, decisions, or report generation. Explicit Pause is a separate control.

Further accessibility work should include keyboard-only testing of every hotspot/dialogue/choice, screen-reader testing, focus restoration after dialogs/routes, contrast review, and reduced-motion testing on every scenario.

## 8. Regional Safety

`src/data/regions/indiaRegions.ts` provides 36 regional profiles covering 28 states and 8 union territories, with hazard categories and explanatory content. `IndiaRegionalMap.tsx` renders the regional visual. This is a static educational directory, not live incident data or a forecast.

## 9. Local project setup

Prerequisites: Node.js 20.19+ or 22.12+ (Node.js 22.16+ is a good baseline) and npm.

```bash
npm install
npm run dev
```

The Vite development server uses port 3000 by default.

Useful commands:

```bash
npm run test       # Run the Node test suite through tsx
npm run typecheck  # TypeScript check
npm run build      # Production bundle
npm run preview    # Preview the production bundle
npm run clean      # Remove dist/ using Node (cross-platform)
```

No environment variables are required by the current frontend implementation. No Gemini API key or backend service is used by the application source.

## 10. Test coverage in the submitted source

Three test files are present:

- `src/data/emergencyGuides/emergencyGuides.test.ts`
- `src/simulations/engine/simulationEngine.test.ts`
- `src/simulations/engine/telemetryHelpers.test.ts`

They cover guide catalogue size/uniqueness/search/shared links, scenario structure, the opening timer, opening initiative, decision-to-report behavior, replay reset, countdown expiration, and qualitative telemetry progression.

A dedicated `npm run test` script has been added so these tests can be invoked consistently.

## 11. Known limitations / next review areas

1. **Emergency source traceability:** `officialReferences` and scenario `officialSource` are currently plain-text source names. Add direct, versioned URLs, publication/revision dates and review dates.
2. **Expert review:** The ZIP alone does not establish that medical, chemical, fire, flood, electrical or rescue content was reviewed by qualified professionals.
3. **Modeled delay vs countdown:** Decision delays contribute to report metrics but do not advance the main countdown. Keep these concepts clearly distinguished or model them consistently.
4. **Outcome rules:** Initial inaction must be an explicit failure condition and must not be overridden by later good decisions.
5. **Opening duration:** Recording initiative must not silently shorten the required 15-second opening window.
6. **Package hygiene:** Remove unused template dependencies and add a package lockfile for the chosen package manager after a successful clean install.
7. **Testing:** Add browser-level tests for route navigation, real 15-second timing, Calm Mode, all five simulations, report rendering and replay.
8. **Portfolio assets:** The selected screenshots are captures from the submitted build. Capture fresh screenshots after the improved build is run and verified.

## 12. Third-party assets and licensing

Review the license of every UI library, icon set, illustration and downloaded asset before public distribution. The OpenMoji project uses CC BY-SA 4.0 for its graphics; if any OpenMoji artwork is used, include the required attribution and comply with ShareAlike requirements. The project does not yet declare an overall project license.
