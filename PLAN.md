# Vibecode Business Foundation — Implementation Plan

## Product Summary

A standalone Next.js website template for non-technical small business owners who use AI coding tools (Cursor, Claude Code, Replit) to customize their site. Ships with sample data for a fictional HVAC company in Martinsburg, WV. Zero database, zero auth, zero CMS — just files, config, and deploy.

---

## Phase 1: Project Scaffolding & Configuration

**Goal:** Set up the Next.js project, tooling, and the central business config file.

### Files to Create

```
package.json
tsconfig.json
next.config.ts
tailwind.config.ts
postcss.config.js
.eslintrc.json
.gitignore
.env.example                  # RESEND_API_KEY, CONTACT_EMAIL
src/config/business.ts        # Single source of truth for all business data
src/app/layout.tsx            # Root layout (fonts, metadata, global styles)
src/app/globals.css           # Tailwind base + custom CSS variables from config
```

### `src/config/business.ts` — Central Config File

This is the most important file in the template. Everything a business owner needs to change lives here in a single typed object:

```
businessConfig = {
  // Identity
  name, tagline, description, logo (path), favicon (path)

  // Contact
  phone, email, address { street, city, state, zip }

  // Hours
  hours: { day: string, open: string, close: string, closed?: boolean }[]

  // Theme / Colors
  colors: { primary, secondary, accent, background, text }

  // Social Media
  social: { platform, url }[]

  // Services (used by Services page)
  services: { slug, name, shortDescription, fullDescription, icon, image, features[] }[]

  // Team Members (used by About page)
  team: { name, role, bio, image }[]

  // Testimonials
  testimonials: { name, company, quote, rating }[]

  // SEO defaults
  seo: { titleTemplate, defaultDescription, siteUrl, ogImage }

  // Contact form
  contactForm: { recipientEmail, subjectPrefix }

  // Footer
  footer: { copyrightHolder, showPoweredBy }
}
```

All values populated with sample data for **"Mountain State Heating & Cooling"** — a fictional HVAC company in Martinsburg, WV.

### Dependencies

```
next (latest App Router)
react, react-dom
typescript, @types/react, @types/node
tailwindcss, postcss, autoprefixer, @tailwindcss/typography
```

### Key Decisions

- **TypeScript strict mode** enabled in tsconfig.json
- Tailwind CSS variables generated from `business.ts` colors at build time
- App Router with `src/` directory convention
- All images served from `public/images/` (no external image hosts)

---

## Phase 2: Shared Layout, Components & Design System

**Goal:** Build the reusable shell (header, footer, nav) and shared UI components with a professional small-business aesthetic.

### Files to Create

```
src/components/layout/Header.tsx          # Logo, nav links, phone CTA button
src/components/layout/Footer.tsx          # Contact info, hours, social links, copyright
src/components/layout/MobileNav.tsx       # Hamburger menu / slide-out drawer
src/components/layout/Container.tsx       # Max-width wrapper

src/components/ui/Button.tsx              # Primary/secondary/outline variants
src/components/ui/Card.tsx                # Service cards, team cards, testimonials
src/components/ui/SectionHeading.tsx      # Consistent section titles
src/components/ui/Badge.tsx               # Tags, labels
src/components/ui/ContactInfo.tsx         # Reusable phone/email/address block
src/components/ui/StarRating.tsx          # For testimonials
src/components/ui/HoursTable.tsx          # Business hours display

src/app/not-found.tsx                     # Custom 404 page
```

### Design Principles

- **Not a startup/developer aesthetic.** Think local business: clean, trustworthy, readable. Large text, clear CTAs, warm colors.
- Google Fonts: one serif or friendly sans-serif (e.g., Inter or DM Sans for body, plus a display font for headings).
- Generous whitespace, large tap targets on mobile.
- Header: sticky, with business name/logo left, nav center/right, phone number CTA button.
- Footer: full-width dark section with address, hours, social links, and copyright.

### Dependencies

- None beyond Phase 1

---

## Phase 3: Homepage

**Goal:** Build a compelling homepage that showcases the business.

### Files to Create

```
src/app/page.tsx                          # Homepage
src/components/home/HeroSection.tsx       # Full-width hero with tagline + CTA
src/components/home/ServicesPreview.tsx    # Grid of top 3-4 services with icons
src/components/home/AboutPreview.tsx      # Short about blurb with image
src/components/home/TestimonialsSection.tsx  # Carousel or grid of testimonials
src/components/home/CTASection.tsx        # "Call us today" / "Get a free estimate"
```

### Content (all pulled from `business.ts`)

- Hero: business name, tagline, CTA buttons ("Call Now" + "Request a Quote")
- Services preview: first 3-4 services from config, linking to `/services/[slug]`
- About preview: short paragraph + link to `/about`
- Testimonials: 3 featured testimonials from config
- CTA banner: phone number, "Contact Us" button

### Dependencies

- Phase 1 (config), Phase 2 (layout + components)

---

## Phase 4: About Page

**Goal:** Tell the business's story with team bios.

### Files to Create

```
src/app/about/page.tsx
src/components/about/StorySection.tsx     # Business history / mission
src/components/about/TeamGrid.tsx         # Team member cards with photos
src/components/about/ValuesSection.tsx    # Core values or certifications
```

### Content

- Business story pulled from a `story` field added to `business.ts`
- Team members grid from `business.ts` team array
- Values/certifications section

### Dependencies

- Phase 1, Phase 2

---

## Phase 5: Services Pages (Listing + Detail)

**Goal:** Dynamic services listing and individual service detail pages.

### Files to Create

```
src/app/services/page.tsx                 # Services listing (grid of all services)
src/app/services/[slug]/page.tsx          # Individual service detail page
src/components/services/ServiceCard.tsx   # Card for listing page
src/components/services/ServiceDetail.tsx # Full detail layout
```

### Behavior

- `/services` — grid of all services from `business.ts`, each linking to detail
- `/services/[slug]` — uses `generateStaticParams()` to statically generate all service pages at build time
- Each detail page: hero image, full description, features list, CTA to contact
- `generateMetadata()` for per-service SEO

### Dependencies

- Phase 1, Phase 2

---

## Phase 6: Contact Page & Email Form

**Goal:** Contact form that sends email via Resend API, plus embedded map and contact info.

### Files to Create

```
src/app/contact/page.tsx                  # Contact page
src/app/api/contact/route.ts             # API route: validate, rate limit, send email
src/components/contact/ContactForm.tsx    # Client component with form + validation
src/components/contact/MapEmbed.tsx       # Google Maps embed or static map image
src/lib/rate-limit.ts                    # In-memory rate limiter (IP-based)
src/lib/sanitize.ts                      # Input sanitization utility
```

### Contact Form Fields

- Name (required)
- Email (required, validated)
- Phone (optional)
- Service interested in (dropdown from config services)
- Message (required, max 2000 chars)

### API Route Logic (`/api/contact`)

1. Rate limit check (5 requests per IP per 15 minutes)
2. Input validation (zod schema)
3. Input sanitization (strip HTML, trim)
4. Send email via Resend API to `businessConfig.contactForm.recipientEmail`
5. Return success/error JSON

### Email Template

- Plain text + simple HTML email
- Contains all form fields
- Reply-to set to the sender's email

### Dependencies

```
resend                        # Email sending
zod                           # Form validation (both client + server)
```

- Phase 1, Phase 2

---

## Phase 7: Blog (MDX-Based)

**Goal:** Simple blog with MDX files — no CMS, no database.

### Files to Create

```
src/app/blog/page.tsx                     # Blog listing
src/app/blog/[slug]/page.tsx              # Individual blog post
src/lib/blog.ts                           # Utility: read MDX files, parse frontmatter
src/components/blog/BlogCard.tsx          # Post preview card
src/components/blog/BlogPost.tsx          # Full post layout with typography
content/blog/spring-hvac-maintenance.mdx  # Sample post 1
content/blog/when-to-replace-furnace.mdx  # Sample post 2
content/blog/energy-saving-tips.mdx       # Sample post 3
```

### MDX Frontmatter Schema

```yaml
title: string
date: string (YYYY-MM-DD)
excerpt: string
author: string
image: string (path to cover image)
tags: string[]
```

### Behavior

- `/blog` — lists all posts sorted by date, with excerpt and cover image
- `/blog/[slug]` — full post with `@tailwindcss/typography` prose styling
- `generateStaticParams()` for static generation
- `generateMetadata()` for per-post SEO
- No pagination needed initially (small blog)

### Dependencies

```
next-mdx-remote or @next/mdx   # MDX rendering
gray-matter                     # Frontmatter parsing
```

- Phase 1, Phase 2

---

## Phase 8: SEO & Structured Data

**Goal:** Comprehensive SEO setup including meta tags, JSON-LD, sitemap, and robots.txt.

### Files to Create

```
src/lib/seo.ts                            # Helper: generate metadata objects
src/lib/json-ld.ts                        # JSON-LD schema generators
src/app/sitemap.ts                        # Dynamic sitemap generation (Next.js convention)
src/app/robots.ts                         # robots.txt generation (Next.js convention)
```

### JSON-LD Schemas (from business.ts data)

- **LocalBusiness** — on homepage (name, address, phone, hours, geo coordinates)
- **WebSite** — on all pages
- **Service** — on each service detail page
- **BlogPosting** — on each blog post
- **BreadcrumbList** — on all inner pages
- **Organization** — in footer/layout

### Meta Tags (per page)

- `title` using template from config (e.g., "Services | Mountain State Heating & Cooling")
- `description` unique per page
- Open Graph: title, description, image, type
- Twitter card: summary_large_image

### Sitemap

- Auto-generated from all static routes + dynamic service/blog slugs
- Uses `siteUrl` from config

### robots.txt

- Allow all, reference sitemap URL

### Dependencies

- Phase 5 (services), Phase 7 (blog) — needs all routes to exist for sitemap

---

## Phase 9: Security Hardening

**Goal:** Production-grade security headers and form protections.

### Files to Create / Modify

```
next.config.ts                            # Add security headers
src/middleware.ts                          # Next.js middleware for additional security
src/lib/rate-limit.ts                     # (Created in Phase 6, enhanced here)
src/lib/sanitize.ts                       # (Created in Phase 6, enhanced here)
```

### Security Headers (in next.config.ts)

```
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
X-XSS-Protection: 1; mode=block
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' https://fonts.gstatic.com;
Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
```

### Form Security

- Rate limiting (already in Phase 6): in-memory Map with IP + timestamp sliding window
- Input sanitization: strip HTML tags, normalize whitespace, enforce max lengths
- Zod validation on server side (never trust client)
- Honeypot field on contact form (hidden field that bots fill out)

### Dependencies

- Phase 6 (contact form)

---

## Phase 10: Sample Data & Static Assets

**Goal:** Populate the template with realistic sample content and images.

### Files to Create

```
public/images/logo.svg                    # Business logo (simple SVG)
public/images/hero.jpg                    # Hero background (placeholder)
public/images/about.jpg                   # About page image
public/images/services/                   # One image per service
  heating-repair.jpg
  ac-installation.jpg
  hvac-maintenance.jpg
  duct-cleaning.jpg
  heat-pump-services.jpg
  emergency-repair.jpg
public/images/team/                       # Team member headshots (placeholders)
  john-doe.jpg
  jane-smith.jpg
  mike-johnson.jpg
public/images/blog/                       # Blog post cover images
  spring-maintenance.jpg
  furnace-replacement.jpg
  energy-tips.jpg
public/favicon.ico
public/apple-touch-icon.png
```

### Sample Business Data (in business.ts)

**Mountain State Heating & Cooling**
- Location: 245 W King St, Martinsburg, WV 25401
- Phone: (304) 555-0187
- Services: Heating Repair, AC Installation, HVAC Maintenance, Duct Cleaning, Heat Pump Services, Emergency 24/7 Repair
- Team: 3 members (owner, lead tech, office manager)
- Testimonials: 4 realistic reviews
- Hours: Mon-Fri 7am-6pm, Sat 8am-2pm, Sun Closed

### Image Strategy

- Use placeholder images with clear labels (e.g., "Replace with your team photo")
- Consider using `https://placehold.co` URLs in development with a note to replace
- Or generate simple SVG placeholders that display the intended image description

### Dependencies

- All previous phases

---

## Phase 11: AI Configuration Files

**Goal:** Create configuration files so AI coding tools understand the project structure and can help owners customize it.

### Files to Create

```
CLAUDE.md                                 # Instructions for Claude Code
.cursorrules                              # Instructions for Cursor AI
AGENTS.md                                 # General agent instructions
```

### CLAUDE.md Contents

- Project overview and architecture
- How to modify business info (edit `src/config/business.ts`)
- How to add a new service
- How to add a new blog post
- How to change colors/theme
- How to deploy to Vercel
- Common customization recipes
- File structure overview
- Testing and build commands

### .cursorrules Contents

- Same information as CLAUDE.md, formatted for Cursor
- Emphasize the config-first architecture
- List key files and their purposes

### AGENTS.md Contents

- Generic agent instructions (works with any AI tool)
- Architecture decisions and why they were made
- "Do not" rules (don't add a database, don't add auth, keep it simple)

### Dependencies

- All previous phases (needs to document the final structure)

---

## Phase 12: Deployment & DX Polish

**Goal:** Ensure zero-config Vercel deploy and smooth Replit experience.

### Files to Create / Modify

```
vercel.json                               # Vercel configuration (if needed beyond defaults)
.replit                                   # Replit run configuration
replit.nix                                # Replit Nix environment
README.md                                 # Setup instructions, customization guide
.env.example                              # Document required env vars
```

### Vercel Deploy

- Should work with "Import from GitHub" → zero config
- Environment variable needed: `RESEND_API_KEY`
- Framework auto-detected as Next.js

### Replit Compatibility

- `.replit` file with run command (`npm run dev`)
- `replit.nix` with Node.js
- Port configuration for Replit's proxy

### README.md

- Quick start (clone, install, configure, deploy)
- "Customize Your Site" section pointing to `business.ts`
- "Add a Blog Post" walkthrough
- Deployment guides (Vercel + Replit)
- Environment variables documentation

### Dependencies

- All previous phases

---

## Dependency Graph

```
Phase 1  (Scaffolding + Config)
  ├── Phase 2  (Layout + Components)
  │     ├── Phase 3  (Homepage)
  │     ├── Phase 4  (About)
  │     ├── Phase 5  (Services)
  │     ├── Phase 6  (Contact + Email)
  │     │     └── Phase 9  (Security Hardening)
  │     └── Phase 7  (Blog)
  │           └── Phase 8  (SEO + Structured Data) ← also needs Phase 5
  ├── Phase 10 (Sample Data) ← needs all pages
  ├── Phase 11 (AI Config Files) ← needs final structure
  └── Phase 12 (Deploy + DX) ← needs everything
```

---

## Package.json Dependencies (Complete)

### Production

```json
{
  "next": "^15",
  "react": "^19",
  "react-dom": "^19",
  "resend": "^4",
  "zod": "^3",
  "@next/mdx": "^15",
  "gray-matter": "^4",
  "next-mdx-remote": "^5"
}
```

### Development

```json
{
  "typescript": "^5",
  "@types/react": "^19",
  "@types/node": "^22",
  "tailwindcss": "^4",
  "@tailwindcss/typography": "^0.5",
  "postcss": "^8",
  "autoprefixer": "^10",
  "eslint": "^9",
  "eslint-config-next": "^15"
}
```

---

## File Tree (Final)

```
vibecode-business-foundation/
├── CLAUDE.md
├── AGENTS.md
├── .cursorrules
├── README.md
├── PLAN.md
├── package.json
├── tsconfig.json
├── next.config.ts
├── tailwind.config.ts
├── postcss.config.js
├── .eslintrc.json
├── .gitignore
├── .env.example
├── vercel.json
├── .replit
├── replit.nix
├── public/
│   ├── favicon.ico
│   ├── apple-touch-icon.png
│   └── images/
│       ├── logo.svg
│       ├── hero.jpg
│       ├── about.jpg
│       ├── services/
│       │   ├── heating-repair.jpg
│       │   ├── ac-installation.jpg
│       │   ├── hvac-maintenance.jpg
│       │   ├── duct-cleaning.jpg
│       │   ├── heat-pump-services.jpg
│       │   └── emergency-repair.jpg
│       ├── team/
│       │   ├── john-doe.jpg
│       │   ├── jane-smith.jpg
│       │   └── mike-johnson.jpg
│       └── blog/
│           ├── spring-maintenance.jpg
│           ├── furnace-replacement.jpg
│           └── energy-tips.jpg
├── content/
│   └── blog/
│       ├── spring-hvac-maintenance.mdx
│       ├── when-to-replace-furnace.mdx
│       └── energy-saving-tips.mdx
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   ├── not-found.tsx
│   │   ├── sitemap.ts
│   │   ├── robots.ts
│   │   ├── about/
│   │   │   └── page.tsx
│   │   ├── services/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/
│   │   │       └── page.tsx
│   │   ├── contact/
│   │   │   └── page.tsx
│   │   ├── blog/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/
│   │   │       └── page.tsx
│   │   └── api/
│   │       └── contact/
│   │           └── route.ts
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── MobileNav.tsx
│   │   │   └── Container.tsx
│   │   ├── ui/
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── SectionHeading.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── ContactInfo.tsx
│   │   │   ├── StarRating.tsx
│   │   │   └── HoursTable.tsx
│   │   ├── home/
│   │   │   ├── HeroSection.tsx
│   │   │   ├── ServicesPreview.tsx
│   │   │   ├── AboutPreview.tsx
│   │   │   ├── TestimonialsSection.tsx
│   │   │   └── CTASection.tsx
│   │   ├── about/
│   │   │   ├── StorySection.tsx
│   │   │   ├── TeamGrid.tsx
│   │   │   └── ValuesSection.tsx
│   │   ├── services/
│   │   │   ├── ServiceCard.tsx
│   │   │   └── ServiceDetail.tsx
│   │   ├── contact/
│   │   │   ├── ContactForm.tsx
│   │   │   └── MapEmbed.tsx
│   │   └── blog/
│   │       ├── BlogCard.tsx
│   │       └── BlogPost.tsx
│   ├── config/
│   │   └── business.ts
│   ├── lib/
│   │   ├── seo.ts
│   │   ├── json-ld.ts
│   │   ├── blog.ts
│   │   ├── rate-limit.ts
│   │   └── sanitize.ts
│   └── middleware.ts
└── 60 files total (approx)
```

---

## Implementation Order (Recommended)

For maximum efficiency, phases can be partially parallelized:

1. **Phase 1** — must go first
2. **Phase 2** — must follow Phase 1
3. **Phases 3, 4, 5, 6, 7** — can be built in parallel after Phase 2
4. **Phase 8** — after Phases 5 + 7
5. **Phase 9** — after Phase 6
6. **Phase 10** — after all pages exist
7. **Phase 11** — after final structure is stable
8. **Phase 12** — last

Estimated total: ~60 files, ~3,500-4,500 lines of code.
