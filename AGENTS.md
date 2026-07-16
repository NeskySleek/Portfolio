# AGENTS.md

## Project overview

This repository contains Newman Ogbo's product and visual design portfolio. It is a Next.js 15 application built with React 19 and TypeScript.

The homepage is based on the Figma file **Newman Ogbo Brand** and uses exported imagery in `public/figma/`. Preserve the design's minimal editorial character, Geist typography, generous whitespace, and compact interface controls.

## Commands

```bash
npm install
npm run dev
npm run build
npx tsc --noEmit
```

The local development URL is `http://localhost:3000`.

## Project structure

- `src/app/` — Next.js routes, metadata, sitemap, robots file, and global styles.
- `src/components/` — navigation, theme controls, motion, loader, project carousel, gallery ticker, and reusable portfolio components.
- `src/data/projects.ts` — structured case-study content.
- `public/figma/` — images exported from the source Figma design.

## Design system

- Use Geist for all interface and display typography.
- Keep colors semantic through CSS custom properties in `src/app/globals.css`.
- Existing themes are Light, Dark, Warm, Electric, Midnight, Moss, Rose, and Ice.
- Any new theme must define both the general tokens (`--bg`, `--text`, etc.) and homepage tokens (`--figma-bg`, `--figma-text`, etc.).
- Maintain accessible contrast for body text, controls, borders, and focus states.
- Avoid generic SaaS styling, purple gradients, glassmorphism, and unrelated visual systems.

## Motion and interaction

- Use Framer Motion for React-driven animation.
- Prefer transforms and opacity for smooth animation.
- Preserve the asset-aware loader, rotating portrait stack, character-based hero reveal, project carousel, and gallery ticker unless a task explicitly replaces them.
- Section motion must not interfere with native scrolling.
- Always support `prefers-reduced-motion`.
- Never block navigation or input while an animation is running.

## Responsive behavior

- Desktop projects use a horizontal carousel.
- Mobile projects stack vertically.
- The gallery ticker remains horizontally animated with varied image sizes.
- Test at approximately 390px, 768px, 1024px, and 1440px widths.
- Avoid fixed widths that cause horizontal page overflow.

## Content and assets

- Do not invent client claims, metrics, awards, or employment history without explicit user-provided information.
- Keep project content centralized in `src/data/projects.ts` where practical.
- Reuse the existing Figma exports rather than substituting placeholders.
- Use `next/image` for meaningful raster imagery.
- Add descriptive alt text; mark decorative or duplicated ticker images appropriately.

## Implementation rules

- Keep TypeScript strict and avoid `any` unless unavoidable and documented.
- Reuse existing components before creating new ones.
- Preserve semantic HTML, keyboard access, visible focus states, and meaningful accessible labels.
- Make focused edits and do not rewrite unrelated sections.
- Do not commit generated directories such as `.next/`, `node_modules/`, or `*.tsbuildinfo`.

## Validation

For small changes, run:

```bash
npx tsc --noEmit
```

Before publishing or after structural changes, run:

```bash
npm run build
```

When the development server is running, avoid deleting `.next/` underneath it. If a production build or cache cleanup causes CSS assets to return `404`, restart `npm run dev` before visual verification.

## Git workflow

- Review `git status` and the staged diff before committing.
- Keep commits focused and use concise, imperative messages.
- Do not stage generated files or unrelated user changes.
- The canonical remote is `https://github.com/NeskySleek/Portfolio.git`.
