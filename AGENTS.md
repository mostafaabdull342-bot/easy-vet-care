# AGENTS.md

Project architecture reference for AI agents working on this codebase.

## Project Overview

**E.Vet Care** is an Arabic/RTL single-page veterinary clinic website. It is a TanStack Start application deployed on Netlify.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 + custom CSS variables |
| Language | TypeScript 5.7 (strict mode) |
| Fonts | Google Fonts — Tajawal (Arabic) |
| Icons | Font Awesome 6.5 |
| Deployment | Netlify |

## Directory Structure

```
src/
├── routes/
│   ├── __root.tsx          # Root layout: sets <html lang="ar" dir="rtl">, loads Google Fonts + Font Awesome
│   └── index.tsx           # Full single-page site (Hero, Stats, Services, Why Us, Team, Testimonials, Gallery, Booking, Contact, Footer)
├── styles.css              # All CSS: Tailwind import + full custom CSS (CSS variables, animations, responsive)
├── data/
│   └── products.ts         # Legacy product data from template (unused, can be removed)
└── router.tsx              # TanStack Router setup with scroll restoration
```

## Key Decisions

- **RTL/Arabic**: `<html lang="ar" dir="rtl">` is set in `__root.tsx`. All UI copy is in Arabic. Font is Tajawal from Google Fonts.
- **Single-page layout**: The entire site lives in `src/routes/index.tsx` as one React component with anchor-link navigation (`#services`, `#booking`, etc.).
- **CSS approach**: Uses CSS custom properties (`--teal`, `--gold`, etc.) defined in `:root` for theming. Tailwind is imported but most styles are in custom CSS classes to preserve original design fidelity.
- **Animations**: Scroll-based fade-in uses `IntersectionObserver` set up in a `useEffect`. Counter animations run when sections enter the viewport.
- **No backend**: The booking form is purely frontend — shows an `alert()` on submit. To add real form handling, use Netlify Forms (see `.agents/skills/netlify-forms-tanstack/SKILL.md`).
- **External CDN assets**: Font Awesome and Google Fonts are loaded from CDN via `<link>` tags in the `head()` config of `__root.tsx`.

## Coding Conventions

- Components: PascalCase
- Routes: kebab-case file names
- CSS: Custom properties for theme tokens; Tailwind utilities for layout only when convenient
- TypeScript strict mode; `@/` path alias maps to `src/`
- React inline styles use `React.CSSProperties` cast when CSS custom properties are needed (e.g., `style={{'--color': '#0B6E6E'} as React.CSSProperties}`)

## Development Commands

```bash
npm run dev      # Start dev server
npm run build    # Production build
npm run preview  # Preview production build
netlify dev      # Local server with Netlify feature emulation (port 8888)
```

## Environment Variables

No environment variables are required for the base site. For AI features, add one of: `ANTHROPIC_API_KEY`, `OPENAI_API_KEY`, `GEMINI_API_KEY`, or `OLLAMA_BASE_URL`.

## Extending the Site

- **Forms with real submission**: Use the `netlify-forms-tanstack` skill to wire up Netlify Forms on the booking section.
- **New pages/routes**: Add files under `src/routes/` following TanStack Router file-based conventions.
- **AI assistant**: The template includes AI chat infrastructure. See `src/data/products.ts` and related files for the pattern; adapt for vet services.
