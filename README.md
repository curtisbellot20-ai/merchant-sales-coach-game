# Jadapay Academy

A gamified merchant services sales training app for Jadapay agents — lessons, quizzes, AI-powered roleplay, and a statement-reading lab. React + Vite + Tailwind, all state saved to `localStorage`.

## Setup

```bash
npm install
cp .env.example .env   # then add your Anthropic API key
npm run dev
```

Add your key to `.env`:

```
VITE_ANTHROPIC_API_KEY=sk-ant-...
```

The Roleplay Arena and its coaching reports call the Claude API directly from the browser. Without a key set, everything else in the app (lessons, quizzes, Statement Lab, dashboard, leaderboard) works fully offline — only the AI roleplay is disabled.

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — production build to `dist/`
- `npm run preview` — preview the production build
- `npm run lint` — run oxlint

## Structure

- `src/components` — screens and UI (Onboarding, HUD, AcademyMap, LessonSlide, QuizEngine, RoleplayArena, CoachingReport, StatementLab, Dashboard, Leaderboard, DailyMissions, AgentNotes)
- `src/data` — lesson content, quiz questions, roleplay scenarios, badges, daily mission pool
- `src/hooks` — `useAgent` (profile/XP/progress, React Context + localStorage), `useRoleplay` (Claude API chat state), `useStatement` (statement drill logic)
- `src/utils` — XP/rank math, Claude API calls, statement fee math
