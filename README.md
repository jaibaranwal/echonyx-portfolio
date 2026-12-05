# ECHONYX — Jai Baranwal

A mobile-first developer portfolio starter inspired by a split frontend/backend visual identity.

## Phase 1 scope

- Split-screen hero: warm frontend side + dark backend side.
- Original inline SVG character and interface artwork.
- GSAP entrance choreography and subtle floating motion.
- Scroll-triggered contact call-to-action.
- Responsive layout with normal vertical mobile scrolling.
- GitHub / LinkedIn links in the footer.

The current version intentionally focuses on the hero and contact ending. Project case studies, work archive, and deeper portfolio sections can be added later.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL shown by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

## Personalise before publishing

1. Replace `hello@echonyx.dev` in `src/components/Contact.jsx` with the email address you want recruiters to use.
2. Verify the LinkedIn URL in `src/components/Contact.jsx`.
3. Update the availability line and role labels in `src/components/Hero.jsx` if needed.
4. Add real project previews when the Work section is introduced.

## Tech stack

- React 19 + Vite
- GSAP + ScrollTrigger + `@gsap/react`
- CSS and inline SVG artwork

## Deployment

This repository can be connected to Vercel. Use the default Vite settings:
- Build command: `npm run build`
- Output directory: `dist`
