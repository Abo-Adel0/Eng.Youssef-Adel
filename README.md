# Youssef Adel Portfolio — v8 Final

A complete bilingual React + Vite portfolio featuring a premium dark interface, responsive layouts, smooth Framer Motion transitions, categorized technology and project sections, English/Arabic support with persistent language preference, accessible navigation, error recovery, SEO metadata, and deployment configuration for Netlify and Vercel.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Add the final projects

Edit `src/data/projects.js`. For each project, add:

- `image`: image path such as `/images/project-name.webp`
- `liveUrl`: the deployed project URL

Place project images inside `public/images/`.

## Add the CV later

Place the PDF inside `public/`, then add a Resume link in `src/components/layout/Navbar.jsx` or the Hero section.

## Deployment

- Netlify: configuration is included in `netlify.toml`.
- Vercel: SPA rewrites are included in `vercel.json`.
