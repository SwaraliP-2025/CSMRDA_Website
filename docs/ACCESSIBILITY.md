# Accessibility — WCAG 2.2 AA & GIGW 3.0

## Implemented measures

| Requirement | Implementation |
| ----------- | -------------- |
| Skip link | First focusable `.skip-link` in shell; utility bar duplicate for visibility |
| Landmarks | `header`, `nav`, `main`, `footer`, labelled regions (ticker, search) |
| Keyboard | Mega-menu and drawer operable via keyboard; focus-visible outlines (saffron) |
| Text resize | Utility bar A− / A / A+ via `--text-scale` on `html` |
| Contrast themes | Normal, high, colour-blind (`data-contrast` on `html`) |
| Forms | Explicit `<label>`, `required`, acknowledgement message on feedback submit |
| Tables | Publications and citizen charter use semantic `<table>` with headers |
| Motion | `prefers-reduced-motion` disables ticker animation and reduces transitions |
| Touch targets | Buttons and nav items target ≥44px min height |
| External links | Icon + sr-only “External link” text |
| Downloads | Type and size shown (e.g. PDF · 2.4 MB) |
| Listen | `speechSynthesis` on content region (progressive enhancement) |
| Voice search | Web Speech API when available (mic button) |
| Language | `html lang="mr"` or `lang="en"` per route |
| Marathi rendering | Noto Sans Devanagari, adequate line-height (1.65 body) |

## GIGW-oriented checklist (summary)

- **Perceivable:** Alt text on decorative placeholders via visible labels; captions/transcript fields on gallery mock items.
- **Operable:** No keyboard traps in mobile menu; pause control on flash ticker.
- **Understandable:** Consistent Marathi/English terminology in data layer; error recovery on empty search state with guidance.
- **Robust:** Semantic HTML, ARIA on tabs/tablist, accordion `aria-expanded`, breadcrumb `nav`.

## Testing recommendations

- Manual keyboard walkthrough of header, search, service checklist, publications filter.
- Screen reader spot-check (NVDA/JAWS) on home and service detail.
- Automated: axe DevTools, Lighthouse accessibility (target ≥95 mobile).
- Viewports: 360, 390, 768, 1024, 1280, 1536 px (see `/reference/output/` screenshots when generated).

## Known gaps

- Live CMS content may introduce untested embeds — policy forbids untrusted scripts in this codebase.
- Chatbot on contact page is a placeholder button only.
- Official PDFs and GIS URLs are `#` until verified with CSMRDA.