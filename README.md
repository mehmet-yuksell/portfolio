# mehmetyuksel.online

The personal portfolio of Mehmet Yüksel, built with Next.js (App Router), React, TypeScript, Tailwind CSS and Motion.

## Requirements

- Node.js 20.9 or newer (CI uses Node 24)
- npm

## Setup

```bash
npm ci
npm run dev
```

Open <http://localhost:3000>. It redirects to `/en`, and `/tr` serves the Turkish version.

## Scripts

| Script                 | What it does                     |
| ---------------------- | -------------------------------- |
| `npm run dev`          | Start the development server     |
| `npm run build`        | Create a production build        |
| `npm start`            | Serve the production build       |
| `npm run lint`         | Run ESLint                       |
| `npm run typecheck`    | Type-check with `tsc --noEmit`   |
| `npm run format`       | Format every file with Prettier  |
| `npm run format:check` | Check formatting without writing |

## Editing content

All content lives in typed files under `src/data`. You don't need to touch any components:

| File                         | Content                                            |
| ---------------------------- | -------------------------------------------------- |
| `src/data/site.ts`           | Name, email, social links, location, hero stats    |
| `src/data/projects.ts`       | Project cards (images go in `public/images`)       |
| `src/data/projectDetails.ts` | Case study on each project's own page              |
| `src/data/skills.ts`         | Skill cards, proficiency levels, toolbox chips     |
| `src/data/posts.ts`          | Blog posts (data & AI), in English and Turkish     |
| `src/data/dictionaries/*.ts` | UI text in English (`en.ts`) and Turkish (`tr.ts`) |

`tr.ts` is typed against `en.ts`, so a missing translation is a type error.

### CV

Add `mehmet-yuksel-cv-en.pdf` and `mehmet-yuksel-cv-tr.pdf` to `public/cv`. The download button appears for each language that has a file.

### Writing a blog post

Add an entry to the top of the `posts` array in `src/data/posts.ts` with a unique `slug`, a `category` (`data` or `ai`), the date, tags, and the title, summary and content in both languages. Content is a list of blocks: paragraphs, `h2` headings, bullet lists, notes and code blocks. Inline text supports `code` and **bold**. The post gets its own page at `/en/blog/<slug>` and `/tr/blog/<slug>`, appears on the blog page, the home page and the sitemap, and is prerendered at build time like every other page.

## Project structure

```
src/
  app/          routes, metadata files (sitemap, robots, icons, OG image)
  components/
    layout/     navbar, footer, theme and language switchers
    blog/       post cards, category filter, post body renderer
    sections/   hero, projects, skills, about, blog preview, contact
    ui/         small reusable building blocks
  data/         editable content
  lib/          i18n, fonts, helpers
```

See [SECURITY.md](SECURITY.md) for the security setup and the manual hardening checklist.
