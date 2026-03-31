# AGENTS.md — Instructions for AI Coding Agents

This file provides context for any AI coding tool (Claude Code, Cursor, Copilot, Replit AI, Windsurf, etc.) working on this project.

## Project Summary

**Vibecode Business Foundation** is a website template for small businesses. It's built with Next.js 15 (App Router), TypeScript (strict), and Tailwind CSS v4. There is no database, no authentication, and no CMS. All business data lives in a single configuration file.

The template ships with sample data for a fictional HVAC company (Mountain State Heating & Cooling, Martinsburg, WV). The owner replaces the sample data with their own business info.

## The One File That Matters

**`src/config/business.ts`** — This is the central configuration file. Every page imports from it. It contains:

- Business identity (name, tagline, description, logo)
- Contact info (phone, email, address, geo coordinates)
- Business hours
- Theme colors (these drive the entire site color scheme via CSS custom properties)
- Social media links
- About section (story, mission, values)
- Services array (each becomes a page at `/services/[slug]`)
- Team members (shown on the About page)
- Testimonials (shown on the homepage)
- SEO defaults
- Contact form settings
- Google Maps embed URL

**When asked to change any business detail, edit this file first.** Do not hardcode business data in components.

## How Colors Work

1. Business owner sets hex values in `business.ts` → `colors: { primary, secondary, accent, dark, light }`
2. Root layout (`layout.tsx`) injects these as inline CSS variables on `<html>`: `--color-primary`, etc.
3. `globals.css` has a Tailwind `@theme` block that maps these variables into the Tailwind theme
4. Components use classes like `bg-primary`, `text-accent`, `border-secondary`

**Result:** Change one color value in the config → entire site updates. No need to touch CSS or Tailwind config.

## How Services Work

The `services` array in `business.ts` drives:
- The services grid on the `/services` listing page
- Individual detail pages at `/services/[slug]` (generated via `generateStaticParams`)
- The services dropdown on the contact form
- The services preview on the homepage (first 4)

To add a service: add an object to the array. To remove: delete it. The pages regenerate automatically.

## How the Blog Works

- Blog posts are `.mdx` files in `content/blog/`
- Each file has YAML frontmatter: `title`, `date`, `excerpt`, `author`
- `src/lib/blog.ts` reads the files, parses frontmatter with `gray-matter`
- `/blog` lists all posts (sorted newest first)
- `/blog/[slug]` renders the MDX with `next-mdx-remote/rsc` and `@tailwindcss/typography`

## How the Contact Form Works

- `src/components/contact/ContactForm.tsx` — client component with form UI + client validation
- `src/app/api/contact/route.ts` — server API route that:
  1. Checks rate limit (5/hour per IP)
  2. Validates honeypot field (bot detection)
  3. Sanitizes inputs (strips HTML)
  4. Validates fields server-side
  5. Sends email via Resend API (or logs to console if no API key)

## SEO

- Root layout sets default metadata from config
- Every page exports its own `metadata` or `generateMetadata`
- JSON-LD structured data: LocalBusiness (homepage), Service (detail pages), BlogPosting (posts), BreadcrumbList (inner pages)
- Auto-generated `sitemap.xml` and `robots.txt`

## Security

- Security headers in `next.config.ts` (CSP, HSTS, X-Frame-Options, etc.)
- Rate limiting on contact form API
- Input sanitization (HTML stripping)
- Honeypot field for bot detection
- API keys only accessed server-side (never in client components)

## Do Not

- Add a database or ORM
- Add authentication or user accounts
- Add a headless CMS
- Remove security headers
- Expose environment variables to client-side code
- Use technical jargon in user-facing error messages
- Hardcode business data outside of `business.ts`

## Commands

```bash
npm run dev    # Start dev server (localhost:3000)
npm run build  # Production build
npm start      # Serve production build
npm run lint   # Lint
```

## Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| Next.js | 15 | Framework (App Router) |
| React | 19 | UI library |
| TypeScript | 5 | Type safety (strict mode) |
| Tailwind CSS | 4 | Styling (with @theme CSS variables) |
| gray-matter | 4 | MDX frontmatter parsing |
| next-mdx-remote | 6 | Server-side MDX rendering |
| @tailwindcss/typography | 0.5 | Prose styling for blog posts |
| Resend | (via fetch) | Contact form email delivery |
