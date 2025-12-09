# Next.js + Tailwind — AI-Driven Starter (VS Code)

This starter includes a modern Next.js + Tailwind setup with placeholders and integration notes for:
- AI-generated branding (Durable / Adobe Firefly)
- CMS: Strapi (headless) or Firebase (BaaS)
- SEO & mobile-first layout

## Quick start
1. Install dependencies:
   ```bash
   npm install
   ```
2. Run dev server:
   ```bash
   npm run dev
   ```
3. Open `http://localhost:3000` in your browser.

## Where to add your AI assets
- `public/ai/` — place AI-generated logos, color-scheme JSON, and hero images
- `components/AIBranding.js` — reads `/public/ai/` assets (example stub included)

## Connect a backend
- **Strapi**: host Strapi separately and point the frontend to your Strapi REST API or GraphQL endpoint (`NEXT_PUBLIC_API_URL` env variable).
- **Firebase**: add your Firebase config to `lib/firebase-config.js` and set corresponding environment variables in `.env.local`.

## Useful AI workflow suggestions
- Generate logos and color schemes with Adobe Firefly or Durable. Export a small SVG/PNG for `public/ai/logo.svg` and a `colors.json` describing primary/secondary values.
- Use the generated color tokens to populate CSS variables in `styles/globals.css` or to programmatically generate Tailwind theme overrides.

## Files included
Minimal set: pages, components, styles, tailwind/postcss config, README.

## Notes
This repo is intentionally small so you can open it quickly in VS Code. Expand pages/components as needed.
