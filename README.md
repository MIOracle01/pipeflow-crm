# Pipeflow — CRM & Deal Pipeline Board

A production-style CRM with a drag-and-drop deal pipeline (Kanban board), built as a
portfolio-grade reference project.

## Stack

- React 19 + TypeScript
- Vite 8
- React Router v6
- TanStack React Query v5 (initial data load, mock API)
- Zustand v5 (board state with localStorage persistence, filters, UI/panel state)
- Tailwind CSS v4
- dnd-kit (`@dnd-kit/core` + `@dnd-kit/sortable`) for drag-and-drop

## Architecture

Feature-Sliced-Design–light layout:

```
src/
  app/          # router, providers, AppLayout (topbar shell)
  pages/        # board/  contacts/  not-found/
  widgets/      # topbar, kanban-board, kanban-column, deal-card,
                #   deal-detail-panel, contacts-table
  features/     # deal-filters, create-deal, deal-editor
  entities/     # domain models + mock API clients
                #   deal (types, mock data, filtering helpers),
                #   pipeline (stage definitions), contact (derived from deals)
  shared/       # UI kit, lib helpers, api client, route constants
  stores/       # board (deals + drag/drop mutations), deal-filters, ui
```

## Features

- **Kanban board** — 6-stage pipeline (New → Contacted → Qualified → Proposal Sent →
  Won / Lost), drag-and-drop reordering within and across columns via `@dnd-kit`
- **Deal cards** — priority badge, tags, value, assigned contact avatar, overdue
  indicator
- **Detail side panel** — click any card to open a full editor: title, company,
  contact, value, priority, stage, due date, tags, notes, delete
- **Quick-add modal** — create a new deal directly into any pipeline stage
- **Filters** — search by title/company/contact, filter by priority and tags
- **Contacts page** — a derived table of every contact across all deals, with open
  deal count and total pipeline value

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:5173.

## Scripts

- `npm run dev` — start Vite dev server
- `npm run build` — type-check (`tsc -b`) and build for production
- `npm run preview` — preview the production build locally
- `npm run lint` — run oxlint

## Notes

- The board is seeded once from a mock API (`entities/deal/api`) that simulates
  network latency, then all further mutations (drag/drop, edits, new deals) are
  handled entirely in the Zustand `board` store and persisted to `localStorage` —
  this mirrors a real app's "fetch once, mutate optimistically" pattern.
- Contacts are derived by aggregating the deal list by contact email, so the two
  views always stay in sync.
- `vercel.json` is included so client-side routes resolve correctly when deployed to
  Vercel and refreshed directly.
