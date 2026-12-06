# CSMRDA website (frontend prototype)

Revamped official website for **Chhatrapati Sambhajinagar Metropolitan Region Development Authority** — Next.js 14, TypeScript, Tailwind, next-intl.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000/mr](http://localhost:3000/mr) (Marathi default) or `/en`.

**If you see a server error** (`vendor-chunks`, “missing required error components”, or HTTP 500): stop all running `next dev` terminals, then:

```bash
npm run dev:clean
```

Run the app from the project root (`CSMRDA_Website`), not the leftover `csmrda-web` folder (that only contains an old `tsconfig.json`).

## Deploy to Netlify

The site uses Next.js locale middleware, so deploy it through Netlify's Next.js
runtime rather than uploading `.next` as a static folder. The included
`netlify.toml` configures the production build and Netlify adapter.

1. Push this repository to GitHub.
2. In Netlify, choose **Add new site → Import an existing project** and select
   the repository.
3. Keep the build settings from `netlify.toml` (`npm run build`, publish
   directory `.next`) and deploy. Netlify will provide the demo URL.

You can verify the production build locally with `npm run build`.

## Scripts

| Command | Purpose |
| ------- | ------- |
| `npm run dev` | Development server |
| `npm run build` | Production static build |
| `npm run lint` | ESLint |
| `npm run screenshots` | Playwright captures to `reference/output/` (requires dev server + `playwright`) |

## Content

All mock copy: `src/data/*.ts` (`mr` / `en`). Replace with CMS/API later.

## Docs

- [Design decisions](docs/DESIGN_DECISIONS.md)
- [Accessibility](docs/ACCESSIBILITY.md)
- [Compliance checklist](docs/COMPLIANCE_CHECKLIST.md)