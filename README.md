# Elavarasan Murugesan — Portfolio

Personal portfolio of **Elavarasan Murugesan**, Senior Full Stack Developer building secure, scalable APIs and SaaS platforms with NestJS, Node.js, React and React Native.

**Live site:** [elavarasandev.netlify.app](https://elavarasandev.netlify.app)

![Portfolio preview](public/og-image.png)

## Features

- **Sections:** Hero, About, Experience timeline, Projects (with a featured project), GitHub activity, API Playground, Tech Stack, Achievements & Certifications, Contact
- **API playground** — send real requests to the site's own REST API, including a live `429` from the rate limiter
- **Command palette** — press `⌘K` / `Ctrl+K` (or the header button) to jump around, or open the built-in terminal
- **System-diagram layout** — sections are nodes on an open canvas; a request travels down the wire as you scroll and switches each one on, with a clickable minimap on wide screens
- **Shape-changing hero** — the headline and the frame around the photo switch between API, web, mobile and desktop; the wording is in `profile.builds`
- **Needle field** — the background is a field of compass needles that point at the travelling request and swirl around the mouse; it only draws when something moves
- **Light and dark themes** — follows the system setting by default; the navbar toggle remembers your choice
- **Live GitHub data** — contribution graph and latest repositories, fetched in the browser
- **Navbar that tracks your position** — highlights the section you're reading
- **Responsive** — tested at phone (375px), tablet and desktop widths
- **Accessible** — keyboard focus styles, skip link, descriptive alt text, WCAG AA colour contrast in both themes, reduced-motion support
- **SEO ready** — Open Graph and Twitter card image, metadata and web manifest

## Tech stack

- [Next.js 16](https://nextjs.org/) (App Router, statically prerendered)
- [React 19](https://react.dev/) and TypeScript 6
- [styled-components](https://styled-components.com/) with CSS variables for theming
- `next/font` (Geist, Geist Mono) and `next/image`
- [Lucide](https://lucide.dev/) and [React Icons](https://react-icons.github.io/react-icons/)
- Deployed on [Netlify](https://www.netlify.com/)

## Getting started

Requires **Node.js 20.9 or later**.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Command         | What it does                         |
| --------------- | ------------------------------------ |
| `npm run dev`   | Start the development server         |
| `npm run build` | Create a production build            |
| `npm run start` | Serve the production build locally   |

### Contact email (optional)

`POST /api/v1/contact` sends messages through [Resend](https://resend.com/). Copy `.env.example` to `.env.local`, and set the same variables in Netlify. Without them the endpoint returns `503` and nothing is sent.

| Variable           | What it is                                  |
| ------------------ | ------------------------------------------- |
| `RESEND_API_KEY`   | API key from the Resend dashboard           |
| `CONTACT_TO_EMAIL` | Address that receives the messages          |

Messages are sent from Resend's test address, which only delivers to the address the Resend account was created with. To send elsewhere, verify a domain in Resend and change `from` in [`contact/route.ts`](src/app/api/v1/contact/route.ts).

## API

Routes live in [`src/app/api/v1/`](src/app/api/v1) and read from `constants.ts`. Limit: 10 requests per 30 seconds.

| Route                          | Returns                                   |
| ------------------------------ | ----------------------------------------- |
| `GET /api/v1/profile`          | Name, role, links                         |
| `GET /api/v1/experience`       | Work history                              |
| `GET /api/v1/projects`         | All projects; filter with `?tag=nestjs`   |
| `GET /api/v1/projects/:id`     | One project, or `404`                     |
| `GET /api/v1/skills`           | Tech stack by category                    |
| `POST /api/v1/contact`         | Emails `{ name, email, message }`         |

## Editing the content

Most content lives in one file, so updating the site rarely means touching components.

| What to change                                                       | Where                                                            |
| -------------------------------------------------------------------- | ---------------------------------------------------------------- |
| Projects, experience, tech stack, achievements, stats, certifications | [`src/constants/constants.ts`](src/constants/constants.ts)       |
| Name, headline, tagline, about text, email, resume and social links, hero highlights, navbar links | [`src/constants/constants.ts`](src/constants/constants.ts) |
| Hero buttons                                                         | [`src/components/Home/index.tsx`](src/components/Home/index.tsx) |
| Contact text                                                         | [`src/components/Contact/index.tsx`](src/components/Contact/index.tsx) |
| Playground endpoints                                                 | [`src/components/ApiPlayground/endpoints.ts`](src/components/ApiPlayground/endpoints.ts) |
| Terminal commands                                                    | [`src/components/CommandPalette/commands.ts`](src/components/CommandPalette/commands.ts) |
| Theme colours (dark and light)                                       | [`src/styles/colors.ts`](src/styles/colors.ts)                   |
| Fonts                                                                | [`src/app/layout.tsx`](src/app/layout.tsx)                       |
| Page title, description, social preview                              | `metadata` in [`src/app/layout.tsx`](src/app/layout.tsx)         |
| Images (profile photo, project screenshots, skill icons, OG image)    | [`public/`](public)                                              |

**Adding a project:** add an entry to `projects` in `constants.ts` with a `cover`: a framed screenshot with a transparent background in `public/projectImage/covers/`, its size, and two gradient colours. `featured: true` adds the "Featured project" label.

**Writing a blog post:** add a Markdown file to `content/blog/`. The file name is its address, so `my-post.md` becomes `/blog/my-post`. Start it with:

```
---
title: My post
description: One or two sentences for the list and search results.
date: 2026-12-30
tags: API, NestJS
draft: true
---
```

Drafts only show in `npm run dev`. Remove the `draft` line to publish. The Blog section and menu link appear with the first published post.

**Adding a skill:** add `{ name, image }` to the right group in `skillGroups`. For a single-colour logo, add `tone: "dark"` or `tone: "light"` so it stays visible in both themes.

**Adding a section:** wrap its content in `Node` with `data-node`, and set `data-port` (0 to 1) to choose where the wire passes through it. `$width` and `$left` place it on the canvas. [`Wire`](src/components/Wire/index.tsx) finds the nodes and draws the rest.

## Project structure

```
src/
├── app/            # layout (fonts, metadata, theme script), page, manifest, api/v1
├── components/     # one folder per section (Home, Projects, …)
├── constants/      # all site content
├── lib/            # API helpers, theme switching, motion
├── styles/         # colour tokens, global styles, shared cell, title and button styles
├── themes/         # styled-components theme (points at the CSS variables)
└── types/          # TypeScript types for the content
```

## Deployment

The site is hosted on Netlify and built with `@netlify/plugin-nextjs`. Security and caching headers are in [`netlify.toml`](netlify.toml).

After changing the social preview image, refresh the cached preview with [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/).

## License

[MIT](LICENSE) © Elavarasan M
