# Technical Review — Submitted PixelCraft Build

**Source inspected:** `disaster-ready pixel craft.zip` uploaded by the project owner.  
**Review date:** 8 December 2026.  
**Review method:** ZIP inventory, source inspection, screenshot inspection, dependency/import scan, and static review of the test suite.

## Summary

The submitted project is a substantial React + TypeScript application. It contains a modular page structure, 46 typed emergency-guide entries, five distinct simulation definitions, scenario scenes, a reusable simulation engine, a decision-driven Incident Report, Calm Mode, regional profiles, and automated test files.

This review is based on the uploaded source. It does not claim that the submitted ZIP has been successfully installed and freshly built in this review environment.

## Verified inventory

| Item | Evidence in source | Result |
|---|---|---|
| React + TypeScript app | `src/main.tsx`, `src/App.tsx`, `tsconfig.json` | Present |
| Main application routes | `src/App.tsx` | Home, Emergency Help, guide detail, Simulation Centre, runner, Safety Library, Regional Safety, About, not found |
| Emergency guides | `src/data/emergencyGuides/categoryA.ts` through `categoryE.ts` | 13 + 11 + 7 + 4 + 11 = 46 |
| Simulation definitions | `src/simulations/scenarios/` | Five scenarios |
| Shared simulation engine | `src/simulations/engine/simulationEngine.ts` | Present |
| Incident Report | `src/simulations/reports/IncidentReportView.tsx` and engine report generator | Present |
| Scenario visuals | `src/components/simulations/scenes/` | Five scene components |
| Calm Mode | `src/hooks/useCalmMode.tsx`, layout and scene integrations | Present |
| Regional directory | `src/data/regions/indiaRegions.ts` | 36 profiles |
| Tests | Three `*.test.ts` files | Present |
| Competition screenshot captures | `.aistudio/.../.tempmediaStorage/` | 60 PNG captures in uploaded archive |

## Findings and priority

### P0 — Initial inaction could receive a non-failure overall outcome

**Evidence:** `src/simulations/engine/simulationEngine.ts`, `generateIncidentReport()`, original outcome rules. If `openingBehavior.tookInitiative` is false, the first success condition is bypassed, but the next condition can still assign `Sound Protective Judgement with Minor Delays` when enough later choices are optimal and `unsafeCount === 0`.

**Impact:** This conflicts with the original requirement that doing nothing for the opening 15 seconds causes the run to fail.

**Correction in this working copy:** Added a higher-priority `Simulation Failed — No Opening Initiative` outcome before the time-expiry and success branches. If both opening inaction and time expiry occur, the report identifies opening inaction as the primary failure and also notes the time limit.

### P1 — Inspecting the opening hotspot shortened the 15-second window

**Evidence:** The original `triggerOpeningInitiative()` changed the phase to `active` and set `openingRemainingSeconds` to zero immediately after a hotspot click. The existing test explicitly expected early transition.

**Impact:** The opening window could end before the full 15 seconds for users who inspected the hotspot.

**Correction in this working copy:** Initiative is now recorded while the phase remains `opening_15s`. The phase advances only when the full opening countdown reaches zero. A new regression test checks the remaining nine seconds after an action at second six.

### P1 — Emergency references are named, not directly traceable URLs

**Evidence:** `officialReferences` in guide data and `officialSource` in scenario data contain strings such as organisation or guideline names. `EmergencyGuidePage.tsx` renders joined reference text rather than clickable source URLs.

**Impact:** A reader cannot easily verify the exact source edition, publication date or passage supporting an instruction. The presence of a source name does not establish expert review.

**Recommended work:** Add structured source objects (`title`, `publisher`, `url`, `publishedOrUpdatedAt`, `accessedAt`, `supports`) and expert review metadata. Review high-risk medical, chemical, fire, electrical and rescue content before public use.

### P1 — Modeled decision delays are not applied to the visible countdown

**Evidence:** `submitSimulationDecision()` increments `internalState.cumulativeDelaySeconds`; it does not decrement `remainingSeconds` or add to `elapsedSeconds`. The report shows modeled cumulative delay separately from elapsed run time.

**Impact:** Users may interpret the countdown as including every consequence delay when it currently measures actual browser simulation time. The report screenshot can show a short elapsed time and a much larger cumulative modeled delay.

**Recommended work:** Explicitly label modeled delay as estimated delay, or update the simulation model so delays affect the scenario timeline consistently without exposing correctness immediately.

### P2 — Package metadata contains stale AI Studio / unused server-side references

**Evidence:** `package.json` declares `@google/genai`, `express`, `dotenv`, `lucide-react`, and `@types/express`; no source import of these packages was found in `src/` or `vite.config.ts`. `metadata.json` originally declared `MAJOR_CAPABILITY_SERVER_SIDE_GEMINI_API`. `.env.example` originally requested Gemini and app URL values. The README was the generic AI Studio starter README.

**Impact:** This makes a frontend-only project look as though it needs a backend/API key and adds avoidable dependency weight.

**Correction in this working copy:** Corrected the metadata and `.env.example`; rewrote README with actual frontend setup. Removed the unused Gemini, Express, dotenv, Lucide, Express-types, Autoprefixer and direct esbuild entries from the root package manifests. The uploaded Bun lock was removed from this npm-based working copy because its workspace metadata no longer matched the cleaned package manifest. Generate and commit a fresh `package-lock.json` with `npm install` on a network-enabled machine before publishing.

### P2 — Vite config used `__dirname` in an ESM project

**Evidence:** The package declares `"type": "module"`, while the original `vite.config.ts` used `__dirname` for path resolution. The config also carried an asset-copy plugin for `src/assets`, although no source references to `/src/assets` were found in the uploaded project.

**Correction in this working copy:** Replaced `__dirname` with an ESM-safe project-root calculation using `fileURLToPath(import.meta.url)` and removed the no-op asset-copy plugin. The production build remains unverified because npm dependencies could not be installed in this environment.

### P2 — No test script in package.json

**Evidence:** The three test files use `node:test`, but the original `package.json` had no `test` script.

**Correction in this working copy:** Added an npm test script using Node's test runner and the existing `tsx` dev dependency.

### P2 — Original README was not project documentation

**Evidence:** The supplied README instructed users to create `.env.local` and add `GEMINI_API_KEY`, despite the source containing no Gemini API import or server implementation.

**Correction in this working copy:** Replaced it with a project-specific README and added dedicated project/technical documentation.

## Validation status

- ZIP extraction: successful.
- Source inventory: inspected.
- Screenshots: inspected for homepage, Emergency Help, simulation environment, Incident Report and Calm Mode.
- Dependency import scan: completed for the listed package dependencies.
- Full dependency installation: **not completed in this review environment**. `npm install` timed out because requests to `registry.npmjs.org` failed with `EAI_AGAIN` DNS/network errors.
- Fresh production build: not run, because dependencies could not be installed.
- Typecheck: not run for the same reason.
- Regression tests: added, but the full Node test suite was not executed because `tsx` could not be installed here.
- Targeted validation: the guide data, regional data, all five scenario modules, telemetry helpers, and simulation engine compiled with the available global TypeScript compiler (5.8.3). Custom Node assertions passed for the five scenario definitions, 46 guide entries/search, 36 regional profiles, 15-second timing, and opening-inaction failure paths.

Run the verification commands on a machine with npm registry access:

```bash
npm install
npm run test
npm run typecheck
npm run build
```

## Recommended next work

1. On a network-enabled machine, install dependencies and verify tests/typecheck/build.
2. Remove unused dependencies and regenerate the selected package lockfile.
3. Add browser tests for all route, simulation, Calm Mode and replay interactions.
4. Replace source-name-only references with direct official links and review dates.
5. Capture fresh screenshots of the post-fix running build.
6. Publish a GitHub README with the case study and screenshots.
