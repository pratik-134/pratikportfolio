# Pratik Kumawat — Personal Portfolio

Editorial, print-inspired personal portfolio engineered with Next.js (App Router), TypeScript, GSAP 3 with ScrollTrigger, Lenis smooth scrolling, and SCSS modules.

## Tech Stack

- **Framework**: Next.js 15 (App Router) + React 19 + TypeScript
- **Animation**: GSAP 3 (ScrollTrigger, matchMedia, quickTo) + `@gsap/react`
- **Smooth Scrolling**: Lenis synced with GSAP ScrollTrigger
- **Styling**: SCSS Modules (no Tailwind, zero component libraries)
- **Typography**: `next/font` (Instrument Serif, Space Grotesk, Space Mono)
- **SEO & Schema**: Metadata API, Open Graph Image generation via `next/og`, JSON-LD Person Schema, `sitemap.ts`, `robots.ts`

## Getting Started

### Prerequisites
- Node.js 18+ (tested on Node v24)
- npm or pnpm

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio.

### Production Build & Lint

```bash
npm run build
npm run lint
```

## Content Management (`/data`)

All resume details, project specs, system metrics, experience chronology, and tech stacks are strictly centralized in:

- [`data/resume.ts`](./data/resume.ts)

To modify text, statistics, or work highlights, edit `data/resume.ts` directly. The UI components consume this typed data contract automatically without needing layout or styling changes.

## Resume PDF Download

The resume PDF is located in [`public/pratik_kumawat_frontend_developer.pdf`](./public/pratik_kumawat_frontend_developer.pdf) and is linked directly by the download button in the Contact section.

## Deployment to Vercel

1. Push your repository to GitHub / GitLab.
2. Import the repository into [Vercel](https://vercel.com).
3. Vercel automatically detects Next.js:
   - Build Command: `next build`
   - Output Directory: `.next`
4. Click **Deploy**.
