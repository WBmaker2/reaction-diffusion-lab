# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Vite + TS static web app (user-chose 2026-09-15). CPU-first pure-function engine, Canvas concentration map, Worker-ready. Subpath-safe asset paths to be verified at deploy.

## Users

Primary: middle/high-school students in classroom-led 25-min activity + 5-min wrap (teacher orchestrates predict → observe → compare flow).
Secondary: teacher operating 15–30-min activity on classroom display + student devices.
Self-directed solo use is not the P0 optimization target.

## Product Purpose

Let students answer “nobody drew stripes — how did pattern appear?” by iterating two virtual substances’ reaction–diffusion (Gray–Scott educational model) in one space and observing pattern emergence.
Success = student runs two controlled runs with one variable changed (F), same initial state and model time, compares them, restores a record from seed+inputs, and states computation vs biological interpretation separately.

## Positioning

Unlike evolution apps (generations + natural selection), this lab makes pattern from concentration change in a single space. Value is connecting small rules to complex outcomes, and distinguishing “looks similar” from measured difference (distribution, region count). It never claims natural-pattern resemblance proves a real organism’s cause.

## Operating Context

Classroom ritual: 3-min predict (small blot persist or vanish) → 5-min baseline observe (model times 0/500/1000/3000) → 7-min F-only A/B → 5-min initial-position invariance check → 5-min “looks same” vs measurement discussion → transfer guess on tiled vs walled space (P1).
Desktop: viz + condition panel side-by-side. Mobile: viz → conditions → run → results stacked. Widths 320/360/768/1280 verified, no horizontal overflow. Tab-hidden pauses computation with stated resume policy; frame rate decoupled from model dt.

## Capabilities and Constraints

P0 only: baseline 3 conditions, F/k variation, fixed seed, stop/resume, same-time comparison.
Model: Gray–Scott ∂u/∂t=D_u∇²u−uv²+F(1−u), ∂v/∂t=D_v∇²v+uv²−(F+k)v; u,v dimensionless, model space/time (never real skin sec/mm). Grid 128×128, dx=1, Du=0.16, Dv=0.08, periodic; 5-point Laplacian; explicit Euler dt=0.2; F∈[0.01,0.06], k∈[0.04,0.07] (exploration range, not pattern guarantee); init u=1,v=0, center 10×10 u=0.5,v=0.25 + optional seed jitter; baseline candidate F=0.035,k=0.065 (pattern names only after engine validation). Max model time 5000; compute-limit vs biological-equilibrium shown differently.
Engine: renderer-independent pure functions; modules laplacian.ts, grayScott.ts, stability.ts, simulationWorker.ts, PatternCanvas.tsx, RunComparison.tsx, each <500 lines. Stability: pure-diffusion mass conserved within float tolerance; uniform u=1,v=0 preserved; dt-halving short-time convergence; dx-change convergence test with jointly adjusted grid/dt. No unconditional clamp of negative/>1 — out-of-tolerance drift is recorded failure (“계산 불안정”), run preserved.
States: ready → running → paused/completed/error. Editing conditions mid-run preserves old run, starts new run. Frame drops never become model-time skips.
Data: Parameters(gridSize,dx,dt,Du,Dv,F,k,boundary,maxTime,seed); Snapshot(modelTime,uGrid,vGrid,meanV,varianceV,rangeV); Run(parameterVersion,initialConditionId,snapshots,numericalStatus). Store key snapshots only, regenerate rest from seed+inputs. Compare badge requires same model time/resolution/boundary or shows caution.
Records: schemaVersion,appId,createdAt,scenarioId,parameters,seed,observations,prediction,explanation. localStorage holds experiment records only (no PII); when unavailable, current session + JSON export.
Inputs: valid ranges + units shown; out-of-range/NaN/Infinity/duplicate-run blocked. Heavy compute: Worker with cancel/stale-ignore/progress/retry.
Rendering: Canvas concentration map is P0 core with fixed legend (no per-run auto-recolor hiding differences). Static-image + numeric-table fallback covers condition comparison when WebGL/Worker unavailable and states unsupported features.
Excluded: real-species prediction, wet-chemistry instructions, free multi-equation editing, P1 boundary/diffusion/curved-surface/resolution study.
Undecided: deploy URL/subpath, target device perf budget numbers (design goals: input response <100ms, heavy compute shows progress/cancel).

## Brand Commitments

Name: 무늬가 태어나는 실험실 (project `reaction-diffusion-lab`). Bright Korean UI. First screen: one question + one start button. Screens: 예측/실험/조건/비교/기록. Single gi-pulse aura on next action only (new-run + compare buttons); static border under reduced-motion. Color never sole state signal (legend+text+shape together). Persistent small ‘업데이트 내역’ button with real first-build/improvement dates. No binding palette/type yet — new world to be established in new-work.

## Evidence on Hand

Design sources: `00-shared-design-principles.md`, `05-reaction-diffusion-lab.md` (2026-09-15, pre-implementation; example values are design cases, tolerances re-check against engine/units). No implementation, no measured perf, no generated images, no testimonials. Computed patterns must come from code/verified data, never image model. image 2.5 availability/license/price unverified — verify at production start, never silently swap.

## Product Principles

1. Conditions, results, and interpretation are stored and shown separately; later condition edits never overwrite earlier results.
2. One variable at a time, same seed/time/resolution, or the comparison says so.
3. Computation status and biological meaning are labeled apart; resemblance is not causation.
4. Failure teaches the next change; no fabricated success numbers.
5. A teacher can run the full loop in 30 minutes on phones and classroom display.

## Accessibility & Inclusion

Keyboard: all drags have numeric/button/arrow alternatives; focus + dialog close/return verified. Reduced-motion defaults to stopped state. 320px compare + numeric-table alternative verified. VoiceOver implementation/verification, TTS/voice-record/autoplay audio explicitly out of scope per shared principles.
