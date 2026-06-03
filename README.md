# IIIT Educational Website Template

This repository is a modern, accessible, and production-ready template for an educational institute built with Next.js 15 (App Router), TypeScript, Tailwind CSS, Framer Motion, Lucide icons, and React Hook Form.

Getting started

1. Install dependencies

```bash
npm install
```

2. Run dev server

```bash
npm run dev
```

Notes

- Dark mode uses the `class` strategy; the `ThemeToggle` component toggles the `dark` class on the `documentElement`.
- Add production-ready form handling by wiring `CTAForm` to an API route or external service.
- The project is scaffolded for accessibility (skip link, semantic elements, form labels) and SEO-ready metadata in `app/layout.tsx`.

Next steps

- Install any additional UI libraries (shadcn/ui) if you want to reuse their components.
- Configure analytics, sitemap, and image optimization for production.
