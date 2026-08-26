# Sarjit Thakor — Portfolio

Professional portfolio for Sarjit Thakor, Laravel Full Stack Developer. Single-page, dark-mode-first,
built with React, Vite, Tailwind CSS, and Framer Motion.

## Tech stack

- **Vite + React + TypeScript**
- **Tailwind CSS** for styling
- **Framer Motion** for scroll/entrance animations
- **React Hook Form** for the contact form
- **lucide-react** for icons

## Getting started

```bash
npm install
npm run dev
```

Open the printed local URL to view the site.

## Contact form setup

The contact form posts to an external form endpoint (no backend required) so submissions arrive
directly in your inbox.

1. Create a free account at [Formspree](https://formspree.io) and create a new form.
2. Copy your form's endpoint (looks like `https://formspree.io/f/xxxxxxxx`).
3. Copy `.env.example` to `.env` and paste it in:
   ```bash
   cp .env.example .env
   ```
   ```
   VITE_FORM_ENDPOINT=https://formspree.io/f/xxxxxxxx
   ```
4. Restart `npm run dev`. Form submissions will now email you directly.

Until `VITE_FORM_ENDPOINT` is set, the form will show a fallback message pointing visitors to your
email address directly.

## Available scripts

- `npm run dev` — start the local dev server
- `npm run build` — type-check and build for production
- `npm run preview` — preview the production build locally
- `npm run lint` — run ESLint

## Project structure

```
src/
├── components/
│   ├── ui/        # Design-system primitives (Button, Card, Badge, Section...)
│   ├── layout/     # Navbar, Footer
│   └── sections/   # Hero, About, Skills, Experience, Projects, Services, Contact
├── data/          # Content: experience.ts, projects.ts, skills.ts, services.ts, nav.ts
├── hooks/         # useActiveSection, useScrolled
├── lib/           # utils.ts (cn helper), animation.ts (Framer Motion variants)
├── types/         # Shared TypeScript types
└── styles/        # Tailwind globals
```

All copy — experience, projects, skills — lives in typed files under `src/data/`, so updating
content doesn't require touching component code.

## Deployment

Not deployed yet. When ready, this builds cleanly for Vercel, Netlify, or any static host:

```bash
npm run build
```

Output is written to `dist/`.
