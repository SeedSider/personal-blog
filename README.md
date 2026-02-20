# Markdown Blog

A simple blog built with **Next.js** using **Markdown** for content. No CMS required.

## Stack

- **Next.js 15** — App Router, React Server Components
- **TypeScript** — Type safety
- **Tailwind CSS** — Styling
- **gray-matter** — Parse YAML frontmatter
- **remark / rehype** — Convert Markdown to HTML

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Adding Posts

1. Create a new `.md` file in `content/posts/`
2. The filename becomes the URL slug (e.g. `my-post.md` → `/blog/my-post`)
3. Add YAML frontmatter at the top:

```yaml
---
title: Your Post Title
date: 2025-02-19
description: A short description for SEO and listings
categories:
  - Category 1
thumbnail: /img/my-post.jpg   # file in content/images/my-post.jpg
---
```

4. Write your content in Markdown below the frontmatter

## Scripts

- `npm run dev` — Start development server
- `npm run build` — Build for production
- `npm run start` — Start production server
- `npm run lint` — Run ESLint
