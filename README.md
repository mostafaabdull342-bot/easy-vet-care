# E.Vet Care — عيادة بيطرية متخصصة

A bilingual (Arabic/RTL) veterinary clinic website for **E.Vet Care**, built with TanStack Start and deployed on Netlify.

## Key Technologies

| Layer | Technology |
|-------|-----------|
| Framework | TanStack Start (React 19, TanStack Router v1) |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 + custom CSS variables |
| Language | TypeScript 5.7 (strict mode) |
| Fonts | Google Fonts — Tajawal (Arabic) |
| Icons | Font Awesome 6.5 |
| Deployment | Netlify |

## Running Locally

```bash
npm install
npm run dev        # Dev server at http://localhost:3000
npm run build      # Production build
npm run preview    # Preview production build
```

> For the full Netlify feature set (functions, edge, forms), use the Netlify CLI:
> ```bash
> netlify dev       # Local server at http://localhost:8888
> ```

## Environment Variables

No environment variables are required for the base site. For AI features, add one of: `ANTHROPIC_API_KEY`, `OPENAI_API_KEY`, `GEMINI_API_KEY`, or `OLLAMA_BASE_URL`.
