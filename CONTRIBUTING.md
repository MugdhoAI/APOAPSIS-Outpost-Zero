# Contributing to Outpost Zero

Outpost Zero is a short educational game by team APOAPSIS for the NASA Space Apps
Challenge 2026. It teaches one idea: power, water, oxygen, food, and radiation
protection interact, so improving one system costs another. Contributions should
make that lesson clearer, the game more reliable, or the science more honest.

## Setup

The playable app lives in `app/`. It is React 19, TypeScript, and Vite 7, with no
backend and no runtime network calls. You need Node.js 22 or newer.

```bash
cd app
npm ci          # install exactly what the lockfile pins
npm run dev     # dev server on http://localhost:5173
```

On Windows PowerShell, `npm.ps1` may be blocked by the execution policy. Use
`npm.cmd run dev` instead.

## Before you open a pull request

Run all three checks from `app/` and make sure they pass:

```bash
npm test            # vitest: engine, persistence, and source registry tests
npm run typecheck   # tsc --noEmit
npm run build       # typecheck, then the production bundle into dist/
```

Keep each pull request to one change. Describe what changed, why it makes the
game better, and how you verified it. If you change anything a player can see,
say which screens you checked, including a narrow mobile width.

## Where things live

```text
app/src/game/        the simulation: types, tuning constants, content, engine
app/src/data/        the NASA source registry
app/src/storage/     save and restore for an unfinished mission, with validation
app/src/components/  one file per screen or card
app/src/styles/      design tokens and layout
```

The simulation is pure. `resolveCycle(state, actionId)` never mutates its input
and always returns the same result for the same state and action. Keep browser
APIs and React out of `app/src/game/`.

## Changing game balance

All numbers live in `app/src/game/constants.ts` and `app/src/game/content.ts`.
Balance is a teaching decision, not a tuning accident:

1. Change the value and update the expected totals in
   `app/src/game/engine.test.ts` in the same commit.
2. Explain the trade off the new value creates. A change that makes one action
   always correct is a step backwards, even if the game gets easier.
3. Play a full five cycle mission with the new value before asking for a merge.

Resource values are game units on a 0 to 100 scale. Never present them as real
NASA engineering measurements.

## Science claims and sources

Every science note points at a record in `app/src/data/sources.ts`, and every
record carries a claim and a limitation side by side. When you add or edit a
note:

- Reference the source by id. The test suite fails if a referenced id does not
  exist in the registry.
- Keep the limitation honest. If the game simplifies, say what it leaves out.
- Link over HTTPS to the primary source, and record the date you accessed it.
- Label the note correctly: NASA fact, data derived context, or game
  assumption. A scripted event is never a measurement.

Do not copy third party articles, images, or code into the repository. Link to
sources instead, and only add assets the team has the right to use.

## Accessibility

Accessibility is part of done, not a later pass:

- Every action is a real `button`. Disabled actions stay in place and explain
  why they are unavailable.
- Status is never carried by colour alone. Cycles, reserves, and outcomes have
  text equivalents.
- Focus stays visible, and screen changes move focus to the new heading.
- Check the layout at a narrow mobile width as well as on desktop.

## What not to add

No accounts, no tracking, no analytics, and no runtime network calls. Mission
progress stays in the player's browser. If a feature needs any of those, open an
issue and make the case first.

## Reporting a problem

Open an issue with the screen you were on, the cycle, the action you chose, what
you expected, and what happened instead. A screenshot helps for layout problems.
For a suspected security issue, follow `SECURITY.md` instead of opening a public
issue.
