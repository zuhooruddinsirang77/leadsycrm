# leadsyCRM — First Draft (v0.1)

Next.js 16 (App Router) + TypeScript + Tailwind v4. Running entirely on in-memory
mock data right now — no Supabase connected yet. Adding a lead, dragging a card in
the Pipeline view, and toggling a task all update the UI live, but nothing persists
on refresh until the database is wired up.

## What's included
- Dashboard — KPI cards, pipeline chart, recent leads, upcoming tasks
- Leads — table view **and** a drag-and-drop pipeline/kanban board (the original
  app only had the dashboard bar chart, no actual board — added this based on the
  "Sales pipeline tracking" feature requirement)
- Tasks — split into **Tasks** (completable, due dates) and **Activity Feed**
  (system-generated events), per the data-model answer from discovery
- Analytics — Pipeline / Sources / Conversion / Lead Scores tabs
- Teams — team selector + a working (local, non-persistent) chat panel
- Rolodex — sorted by **last name** per the discovery answer, with A–Z filter
- Settings, Import Leads, Export Data — scaffolded, not yet wired to Supabase

Landing/marketing page intentionally **not** built yet, per instruction.

## Run it locally
\`\`\`bash
npm install
npm run dev
\`\`\`
Visit http://localhost:3000

## Deploy to Vercel (fastest path to a shareable link)
\`\`\`bash
npm install -g vercel   # if you don't have it
vercel
\`\`\`
Follow the prompts (link or create a project) — it'll print a live `*.vercel.app`
URL in under a minute. Running `vercel --prod` instead deploys straight to production.

Alternatively: push this folder to a GitHub repo and import it at vercel.com/new —
same result, with auto-deploy on every push going forward.

## Next steps (not yet done)
- Connect Supabase: replace `src/lib/mock-data.ts` and `src/lib/leads-store.tsx`
  with real Supabase queries/mutations once a project URL + keys are available
- Auth (Supabase Auth) — currently every screen assumes a single logged-in user
- Real user roles/permissions, RLS policies
- Real-time sync (Supabase Realtime) for pipeline/chat/tasks across users
- CSV import field-mapping + dedupe logic, multi-format export
- Email integration (the real scope question from discovery — still needs an answer)
