# Pacepal

Pacepal is an agent that remembers what you are learning and hands you a daily study plan. It is designed to plug into Mastra for tool-calling and long-term memory.

## What you can do now
- Ask onboarding questions: what you are learning, time per day, preferred format.
- Store answers in memory (UI state today; wire into Mastra memory next).
- Generate a structured daily plan that adapts to your time budget.

## Quickstart
```bash
pnpm install
pnpm dev
```
The homepage lives at `src/routes/index.tsx` and ships the onboarding form, stored profile preview, and the plan generator.

## Building for production
```bash
pnpm build
```

## Testing
```bash
pnpm test
```

## Mastra integration (next step)
- Connect the onboarding form actions to Mastra memory/storage.
- Use Mastra tool-calling to fetch/update the saved learning profile.
- Generate the daily plan from Mastra context instead of local state.

## Tech stack
- Vite + React + TypeScript
- TanStack Router
- Tailwind CSS
- Lucide icons
