# Pacepal

Agent-first study companion that remembers what you’re learning and hands you a daily plan. The target UI uses an App Router structure under `/app`, shadcn/ui components, and local `useState` for all flows.

## Target experience
- **Shell:** Left sidebar navigation (Dashboard, Plan, History, Settings) with lucide icons; top header shows app name and a small user chip; responsive spacing and subtle shadows.
- **Dashboard `/`**: “Today’s Plan” hero card, three mock plan items, and a “Check-in” card with quick buttons (Easy, Okay, Hard).
- **Onboarding `/onboarding`**: Three-step wizard (Topic → Daily time → Preferred style) using shadcn Card, Button, Input, Select, Textarea, Progress. “Continue” advances steps locally; no submit wiring yet.
- **Plan `/plan`**: Plan list with a “Regenerate” button (no backend logic).
- **History `/history`**: Simple table of past days (mock rows).
- **Settings `/settings`**: Theme toggle UI and notifications toggle UI only.
- **State model:** Pure `useState`; no Zustand, DB, or remote calls. Mastra integration is optional and isolated in `pacepal-mastra/`.
- **Styling:** Tailwind v4 + shadcn/ui primitives (Button, Card, Badge, Tabs optional, Separator, Progress, Input, Select, Textarea, Table, Switch, DropdownMenu) with lucide-react icons.

## Install UI stack (if rehydrating)
Tailwind v4 and shadcn/ui are already present; to reproduce a fresh setup:
```bash
# Tailwind v4
pnpm add -D tailwindcss@latest @tailwindcss/vite

# shadcn/ui
pnpm dlx shadcn-ui@latest init
pnpm dlx shadcn-ui@latest add button card badge tabs separator progress input select textarea table switch dropdown-menu
```

## Run the web app
```bash
pnpm install
pnpm dev    # http://localhost:3000
```

### Production build
```bash
pnpm build
```

### Tests
```bash
pnpm test
```

## Repository layout
- `src/routes/` – Current router/pages (to be migrated into `/app` App Router shell).
- `src/components/ui/` – shadcn/ui primitives.
- `src/db/` – Drizzle schema and client; only needed if you later turn on persistence (`DATABASE_URL`).
- `pacepal-mastra/` – Optional Mastra workspace; currently a weather demo you can replace with Pacepal agents.

## Next build steps
1) Migrate pages into `/app` with the shared sidebar + header layout.
2) Implement the onboarding 3-step flow with shadcn components and local state.
3) Mock data for Dashboard, Plan, History, and Settings toggles; keep logic local.
4) (Optional) Swap the Mastra demo for a Pacepal agent that persists onboarding answers and regenerates plans.
