---
name: app-builder
description: Turn an app idea into a working web app through a one-question-at-a-time interview, planning files, and one approved task at a time, with Playwright screenshots, sample data and regular commits. Use when the user wants to build a new app, gives an app idea, or says "next task" or "go" on an app started with this skill.
argument-hint: "[app idea]"
---

# App Builder

App idea (may be empty): $ARGUMENTS

Each app lives in `~/Work/<app-slug>/` with its own git repository.

## 0. Resume check

If the app in question already has a `PROGRESS.md`, do not interview again. Read `PROGRESS.md`, `PLAN.md` and the next `TASK{n}.md`, say where things stand, and continue at the task loop. If it is unclear which app is meant, ask.

Before anything else on a new app, check `git config user.name` and `git config user.email`. Commits fail without them. If either is missing, ask the user what to use and set it in the app's repository only. Do not make one up.

## 1. Interview

Ask **one question per message** and wait for the answer. Offer 2 to 4 options with a recommendation when that helps, and always accept a free-form answer. Skip anything already answered.

1. **Idea.** Use the argument above. If it is empty, ask for it. Then ask, one at a time, who it is for, the core features and the main screens.
2. **Tech stack**, one question per layer, recommending what suits the earlier answers:
   frontend, styling/UI kit, backend, database, ORM/data access, authentication, hosting. "None" is a valid answer.
3. **Layout:** mobile, laptop, or both.
4. **Navigation:** sidebar or top menu. If mobile is included, also ask how it collapses (drawer, bottom bar, hamburger).
5. **Theme:** dark, light, or both with a theme switcher.

**Default stack.** React + Vite, plain CSS, Express, SQLite through `node:sqlite`, no ORM, no auth, local only. Recommend it where it fits, because the starter in `template/` builds it in seconds. With the first stack question, say that replying "defaults" accepts the recommendation for every remaining question. Still list those choices in the summary.

Finish with a short summary of every answer and ask the user to confirm it before writing any file.

The default target is a responsive web app or PWA. If the user picks a native stack, say that Playwright cannot test native screens and agree on how to handle that before going on.

## 2. Planning

After the summary is confirmed, create `~/Work/<app-slug>/`, run `git init`, and add a `.gitignore` covering dependencies, build output, `.env` and test reports. If the folder already exists and has files in it, ask before using it.

Write `PLAN.md` (idea, interview decisions, screens, data model, architecture, testing approach) and `CLAUDE.md`. Then write **one outline file** in the scratchpad and generate the rest from it:

```
python3 -I ~/Work/.claude/skills/app-builder/template/tools/plan.py <outline.md>     # run inside the app folder
```

```
# M1 Core loop | a user can do the main thing end to end
## Setup, seed and first list
goal: ...
steps: ...; ...
accept: ...; ...
tests: ...
screens: ...
```

Each `# M` heading needs exactly five `##` tasks. The script writes `MILESTONES.md`, `milestones/M*/TASK1-5.md` and `PROGRESS.md`. Cover **all** milestones in the one outline, keep every field to a line, and size tasks so each leaves the app running.

M1/TASK1 is a thin end-to-end slice: starter, data model, seed and the first real screen.

The app's `CLAUDE.md` must say:

> This app is built with the app-builder skill. Read `~/Work/.claude/skills/app-builder/SKILL.md` and `PROGRESS.md` before doing anything. Work on one task at a time and wait for the user's go before starting the next.

Commit the planning files, summarise the milestones, and **stop. Wait for the user's go before starting M1/TASK1.**

## 3. Task loop

Work on **exactly one task file**, the next unfinished one.

1. Read the task file and mark it in progress in `PROGRESS.md`.
2. **M1/TASK1 only, default stack:** copy the starter into the app folder. It installs, adds Playwright and commits.
   `sh ~/Work/.claude/skills/app-builder/template/tools/new-app.sh ~/Work/<app-slug> "<App Name>"`
3. Implement the task. Commit at each working step.
4. **Sample data.** Keep the seed script current with the schema. It must be safe to run repeatedly. Data is realistic but fictional: plausible names, amounts and dates, every status a record can have, one very long name, one very large number, and enough rows to show lists, paging and charts properly. Never use real people's details. Use `example.com` for emails.
5. **Test.** Add Playwright tests for the task's acceptance criteria.
6. **Check**, in one command: `npm run check -- M{m}-TASK{n}`. It builds, runs every test, screenshots every screen in each viewport and theme, fails on console errors or sideways scrolling, and writes `sheet-mobile.jpg` and `sheet-laptop.jpg`.
7. **Look at the two sheets**, not every PNG. Open a single screenshot only when something looks wrong. Look for clipping, overlap, poor contrast, and empty states that give no guidance. Fix and run the check again.
8. Update `PROGRESS.md` (status, `Next:`, a log line with test results) and commit, screenshots included.
9. Report what was built, the test results, the screenshot folder and how to run it (`npm run seed && npm start`). Then **stop and wait for an explicit go**.

## Starter notes

- `src/config.ts` holds the interview answers: `NAV`, `THEMES` (one entry removes the switcher), `VIEWPORTS` (delete the one not wanted) and `SCREENS`. A new screen is one entry there plus one in `src/pages.tsx`. Use `nav: false` and `shot:` for detail and form screens.
- Add empty, error and dialog states to `EXTRA` in `tests/screens.spec.ts`.
- On a phone the sidebar becomes a bottom bar and the top menu wraps. A drawer or hamburger has to be built. Do it in M1 if chosen, also if there are more than about five menu entries.
- Server files are run by Node directly (22.18 or newer): no `enum`, and imports keep the `.ts` extension. Use `day()` from `server/db.ts` for dates, not `toISOString()`.
- Update the screen as soon as a checkbox or toggle changes, and undo if the save fails. Waiting for the server feels broken and makes `check()` fail.

## Other stacks

No starter applies. Carry over the same setup: a Playwright config that seeds a separate test database, a screenshot spec that loops over screens, viewports and themes, and `tools/check.sh`. Install the browser with `npx playwright install chromium`; do not add `--with-deps`, which expects apt and this machine runs Arch.

## Building fast

- Write related files in one step, and do not re-read files you just wrote.
- While developing, run only the test you are working on (`npx vite build && npx playwright test -g "name"`). Run the full check once at the end.
- Add a dependency only when it saves real work.

## Rules

- Never start the next task without an explicit go. A question, comment or change request is not a go.
- One go covers one task, unless the user clearly names more.
- Never mark a task done with failing or skipped tests. Report the failure with its output.
- If requirements change, update `PLAN.md`, `MILESTONES.md` and the affected task files first, and commit that change.
- Never push, deploy or create a remote repository without asking.
- Keep secrets in `.env`, commit only `.env.example`.
