# Design decisions — CSMRDA website

## Stack

- **Next.js 14 App Router** with static generation for predictable performance on slow networks.
- **TypeScript** across UI and `/src/data/*` content modules for CMS handoff.
- **Tailwind CSS** plus CSS variables for theme tokens (normal, high contrast, colour-blind-friendly).
- **next-intl** with locale prefix: `/mr` (default) and `/en`.
- **Fonts:** Noto Sans Devanagari (Marathi) and Inter (Latin/UI) via `next/font`.
- **Icons:** Lucide React only — no heavy UI kits or third-party embeds.

## Information architecture

Marathi-first labels with English parallels. Six primary nav groups match the brief: About, Services, Departments, Development Plan & Maps, Publications, Contact. Secondary routes cover RTI, citizen charter, news, gallery, projects, search, sitemap, and policy pages.

## Design system

| Token | Role |
| ----- | ---- |
| Charcoal `#141414` | Footer, hero, utility bar (logo background tone) |
| Saffron `#f58232` | Logo acronym / CTAs / ticker (primary accent) |
| Brand green `#00a651` | Logo spiral / success / development accents |
| Heritage brown `#7b634b` | Section headings, warm neutrals |
| Warm white surface | Page background |
| 8px grid, 1280px max width | Layout rhythm |
| 12px card radius, soft shadows | Cards and panels |

Motion defaults to 150–200ms ease-out; ticker and scroll respect `prefers-reduced-motion`.

## Content

All copy lives in `/src/data/*.ts` as typed `LocalizedText` (`mr` / `en`). Numeric and official facts are placeholders with `// TODO: verify with CSMRDA` in source data where applicable.

## Templates

- **Service detail:** stepper, interactive checklist, fees/timeline notes, FAQ, sticky Apply/Track bar (external hand-off).
- **Department detail:** functions, HOD card, organogram placeholder, empty states for missing updates/documents.
- **Publications:** filterable table with date, source, file type/size.

## Search

Client-side mock index over services, departments, publications, and nav pages — structured for replacement with a backend search API.

## Images

SVG/labelled placeholders only until CSMRDA-approved assets are supplied.