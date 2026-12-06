# Compliance self-declaration (UI / citizen experience)

Self-assessment for the CSMRDA frontend mock. Production sign-off requires content verification with CSMRDA and hosting hardening.

| Area | Status | Notes |
| ---- | ------ | ----- |
| UI / citizen experience | Partial | Full IA and templates; mock data and placeholders for officials and numbers |
| Accessibility (WCAG 2.2 AA) | Partial | Patterns implemented; formal audit pending |
| GIGW 3.0 alignment | Partial | See `ACCESSIBILITY.md` |
| Content & IA | Yes | Departments, services, publications structure preserved from brief |
| Search | Mock | Client index; no server indexing |
| Services | Mock | BPMS/external URLs are placeholders |
| Multilingual | Yes | `/mr` default, `/en` parallel routes |
| Responsive | Yes | Tailwind breakpoints; screenshot script provided |
| Feedback / help | Partial | Feedback form client-only; FAQ searchable |
| Performance | Target met (build) | SSG; first-load JS ~87 kB shared; key pages static |
| Transparency | Partial | Last updated dates; visitor count placeholder |
| Security (frontend) | Partial | Security headers in `next.config.mjs`; no secrets in repo |
| Validation | Build + lint | `npm run build` and `npm run lint` pass |

**Declaration:** This deliverable is a frontend-ready prototype for review. It is not an official government publication until content, logos, and contacts are approved and deployed on an authorised domain.