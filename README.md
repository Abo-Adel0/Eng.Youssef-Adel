# Youssef Adel Portfolio V11

React and Vite portfolio with seven project previews and a work experience panel in About.

## Run locally

```bash
npm ci
npm run dev
```

## Production

```bash
npm run build
npm run preview
```

For Vercel, use the Vite preset and the `dist` output directory.

## Project gallery

Edit `src/data/projects.js` and place screenshots in `public/projects/`. Each project has a live URL and a category. Use `frontend` for Websites and `fullstack` for Platforms. Use `store` for E-commerce. Use `bot` for Telegram bots. Desktop rows contain 2, 2 and 3 projects.

## Employment

The About section uses `src/components/sections/Experience.jsx`. The current role counts completed months since the reported tenure of two months on 12 December 2026. When that role ends, set its final month count and change `current` to `false`. The CV is a separate file at `public/cv/Youssef-Adel-CV.pdf`.
