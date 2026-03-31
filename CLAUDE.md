# CLAUDE.md — Instructions for Claude Code

## Business Context

```
Business Name: Mountain State Heating & Cooling
Location:      245 W King St, Martinsburg, WV 25401
Phone:         (304) 555-0187
Email:         info@mountainstateheating.com
Industry:      HVAC (Heating, Ventilation, Air Conditioning)
Config File:   src/config/business.ts
```

## Project Overview

This is a **Vibecode Business Foundation** template — a complete small business website built with Next.js 15, TypeScript (strict), and Tailwind CSS v4. It's designed for non-technical business owners to customize using AI coding tools.

**Core principle:** All business data lives in a single config file (`src/config/business.ts`). Pages read from it. Change the config, the whole site updates.

## Architecture

- **Framework:** Next.js 15 with App Router
- **Language:** TypeScript with strict mode
- **Styling:** Tailwind CSS v4 with config-driven CSS custom properties
- **Blog:** MDX files in `content/blog/`, parsed with gray-matter + next-mdx-remote
- **Contact form:** Client component → API route → Resend API (or console log fallback)
- **Deployment:** Vercel (zero config) or Replit

## Key Files

| File | Purpose |
|------|---------|
| `src/config/business.ts` | **THE config file** — business name, phone, services, team, colors, everything |
| `src/app/layout.tsx` | Root layout — injects CSS color variables from config |
| `src/app/globals.css` | Tailwind imports + `@theme` block mapping CSS vars |
| `src/app/page.tsx` | Homepage |
| `src/app/about/page.tsx` | About page |
| `src/app/services/page.tsx` | Services listing |
| `src/app/services/[slug]/page.tsx` | Service detail (uses `generateStaticParams`) |
| `src/app/blog/page.tsx` | Blog listing |
| `src/app/blog/[slug]/page.tsx` | Blog post (MDX rendering) |
| `src/app/contact/page.tsx` | Contact page (two-column layout) |
| `src/app/api/contact/route.ts` | Contact form API (rate limiting + Resend) |
| `src/lib/json-ld.ts` | JSON-LD structured data generators |
| `src/lib/blog.ts` | Blog utilities (read MDX, parse frontmatter) |
| `src/lib/rate-limit.ts` | In-memory rate limiter |
| `src/lib/sanitize.ts` | HTML tag stripping for form inputs |
| `content/blog/*.mdx` | Blog posts (frontmatter + MDX content) |
| `next.config.ts` | Security headers |

## File Structure

```
src/
├── app/
│   ├── layout.tsx            # Root layout (Header + Footer wrapper)
│   ├── page.tsx              # Homepage
│   ├── globals.css           # Tailwind + CSS custom properties
│   ├── sitemap.ts            # Auto-generated sitemap
│   ├── robots.ts             # robots.txt
│   ├── about/page.tsx
│   ├── services/
│   │   ├── page.tsx          # Listing
│   │   └── [slug]/page.tsx   # Detail
│   ├── blog/
│   │   ├── page.tsx          # Listing
│   │   └── [slug]/page.tsx   # Post
│   ├── contact/page.tsx
│   └── api/contact/route.ts
├── components/
│   ├── layout/               # Header, Footer, MobileNav
│   ├── ui/                   # Button, Card, SectionHeading, StarRating
│   ├── home/                 # HeroSection, ServicesPreview, etc.
│   └── contact/              # ContactForm
├── config/
│   └── business.ts           # Central config
└── lib/                      # json-ld, blog, rate-limit, sanitize
content/
└── blog/                     # MDX blog posts
public/
└── images/                   # Logo, service images, team photos, etc.
```

## Color System

Colors flow: `business.ts` → CSS variables on `<html>` → Tailwind `@theme` block → utility classes.

Change colors in `business.ts`:
```ts
colors: {
  primary: "#1e40af",    // Buttons, links, headings
  secondary: "#0f766e",  // Secondary buttons, highlights
  accent: "#dc2626",     // CTAs, emergency highlights
  dark: "#1e293b",       // Header, footer backgrounds
  light: "#f8fafc",      // Section backgrounds
}
```

Components use: `bg-primary`, `text-accent`, `bg-dark`, `text-secondary`, etc.

## Common Tasks

### Change business information
Edit `src/config/business.ts`. All pages read from this file.

### Add a new service
Add an object to the `services` array in `business.ts`:
```ts
{
  slug: "new-service",
  name: "New Service",
  shortDescription: "Brief description for cards",
  fullDescription: "Full description for the detail page",
  icon: "🔧",
  image: "/images/services/new-service.svg",
  features: ["Feature 1", "Feature 2"],
}
```
The service automatically appears on `/services` and generates `/services/new-service`.

### Add a blog post
Create `content/blog/my-post-slug.mdx`:
```mdx
---
title: "Post Title"
date: "2025-01-15"
excerpt: "Short summary"
author: "Author Name"
---

Post content in markdown...
```

### Change colors
Edit the `colors` object in `business.ts`. No other files need changes.

### Add a team member
Add to the `team` array in `business.ts`. Add a photo in `public/images/team/`.

## Commands

```bash
npm run dev    # Start development server on localhost:3000
npm run build  # Production build
npm start      # Run production build
npm run lint   # Lint check
```

## Rules

- **Always** read from `business.ts` — never hardcode business data in components
- **Never** add a database, auth system, or CMS — this is a static-first template
- **Keep it simple** — the target user is a non-technical business owner
- **Mobile-first** — all pages must work on 375px screens
- **Don't** remove security headers from `next.config.ts`
- **Don't** expose API keys in client components (only use env vars in API routes and server components)
- Contact form validation messages must use plain English, not technical jargon
- All new pages should export metadata for SEO
