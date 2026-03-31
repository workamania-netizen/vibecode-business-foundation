# Vibecode Business Foundation

A professional website template for small businesses — built with Next.js, designed to be customized with AI coding tools like Claude Code, Cursor, or Replit.

Ships with sample data for a fictional HVAC company. Replace the sample info with your own and you have a complete business website.

## Quick Start

### 1. Get the code

Download or clone this project to your computer.

### 2. Install dependencies

Open a terminal in the project folder and run:

```
npm install
```

### 3. Start the development server

```
npm run dev
```

Then open **http://localhost:3000** in your browser. You should see the sample HVAC website.

### 4. Customize your business info

Open the file **src/config/business.ts** in any text editor. This one file controls your entire website:

- **Business name and tagline** — shown in the header, hero, and footer
- **Phone, email, and address** — shown on every page
- **Business hours** — shown in the footer and contact page
- **Colors** — change `primary`, `secondary`, and `accent` to match your brand
- **Services** — add, edit, or remove services (they automatically appear on the Services page)
- **Team members** — shown on the About page
- **Testimonials** — shown on the homepage

Save the file and your website updates instantly.

### 5. Add a blog post

Create a new file in the **content/blog/** folder. Name it with dashes (like `my-new-post.mdx`). Copy the format from the existing sample post:

```
---
title: "Your Post Title"
date: "2025-01-15"
excerpt: "A short summary of your post."
author: "Your Name"
---

Write your post content here. You can use **bold**, *italics*, and [links](https://example.com).
```

### 6. Set up the contact form

The contact form works out of the box for testing — submissions are logged to the terminal. To receive real emails:

1. Sign up at **https://resend.com** (free tier: 100 emails/day)
2. Create an API key at https://resend.com/api-keys
3. Copy the `.env.example` file to `.env.local`:
   ```
   cp .env.example .env.local
   ```
4. Paste your API key and email address into `.env.local`

### 7. Replace placeholder images

The images in **public/images/** are placeholders. Replace them with your own photos:

- `logo.svg` — your business logo
- `images/services/` — one image per service
- `images/team/` — team member photos
- `images/blog/` — blog post cover images

### 8. Deploy to Vercel (free)

1. Push your code to GitHub
2. Go to **https://vercel.com** and sign in with GitHub
3. Click "Import Project" and select your repository
4. Add your `RESEND_API_KEY` and `CONTACT_EMAIL` in the Environment Variables section
5. Click Deploy

Your site will be live in about 60 seconds.

## Project Structure

```
src/config/business.ts  ← Your business info (edit this!)
src/app/                ← Pages (homepage, about, services, blog, contact)
src/components/         ← Reusable UI components
src/lib/                ← Utilities (blog reader, rate limiter, etc.)
content/blog/           ← Blog posts (MDX files)
public/images/          ← Images and logo
```

## Commands

| Command         | What it does                    |
|----------------|---------------------------------|
| `npm run dev`  | Start development server        |
| `npm run build`| Build for production            |
| `npm start`    | Run the production build        |
| `npm run lint` | Check code for issues           |

## Tech Stack

- **Next.js 15** with App Router
- **TypeScript** (strict mode)
- **Tailwind CSS v4** with config-driven custom properties
- **MDX** for blog posts
- **Resend** for contact form emails

## License

MIT
