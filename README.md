# Vishnu R — Portfolio

Personal portfolio of Vishnu R, Full Stack Software Engineer. A game-inspired site with 3D skill reels, an arcade of playable games, case studies, an engineering playground and a validated contact form.

Built with Next.js 16 (App Router), React 19, TypeScript (strict), Tailwind CSS 4, GSAP + ScrollTrigger, Motion, Lenis, React Hook Form + Zod, Resend and PixiJS.

## Requirements

- Node.js 20.9 or newer (developed on 22)
- pnpm 10

## Getting started

```bash
pnpm install
cp .env.example .env.local   # optional, see "Environment variables"
pnpm dev                     # http://localhost:3000
```

| Script           | What it does                          |
| ---------------- | ------------------------------------- |
| `pnpm dev`       | Development server                    |
| `pnpm build`     | Production build                      |
| `pnpm start`     | Serve the production build            |
| `pnpm lint`      | ESLint                                |
| `pnpm typecheck` | TypeScript, no emit                   |
| `pnpm format`    | Prettier                              |

## Development on your phone or another machine

`pnpm dev` prints a Network URL. Next.js blocks its dev scripts for unknown hosts, which leaves the page visible but dead (no theme, no demos, no buttons). `allowedDevOrigins` in `next.config.ts` allows private network addresses; restart `pnpm dev` after changing it. Production builds are not affected.

## Before you publish

1. **Resume PDF.** The file served is `public/resume.pdf`. Replace it to update the download; remove it and every "Download Resume" button disappears. The download name is `resumeFileName` in `src/data/site.ts`.
2. **Email, GitHub and LinkedIn.** Edit `social` in `src/data/site.ts`. A value set to `null` is not rendered.
3. **Site URL.** Set `NEXT_PUBLIC_SITE_URL` to the deployed origin so canonical URLs, the sitemap, `robots.txt` and Open Graph images point at the right place.

Also review the case-study text in `src/data/projects.ts` against your resume. It was written from the project highlights only; nothing was invented, but the wording is yours to adjust.

## Environment variables

All optional. See `.env.example`.

| Variable               | Purpose                                                        |
| ---------------------- | -------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Public origin, no trailing slash                               |
| `RESEND_API_KEY`       | Resend API key (server only)                                   |
| `CONTACT_TO_EMAIL`     | Inbox that receives contact messages (server only)             |
| `CONTACT_FROM_EMAIL`   | Sender address on a domain verified in Resend (server only)    |

### Contact form behaviour

- The same Zod schema (`src/features/contact/schema.ts`) validates in the browser and again in `POST /api/contact`.
- Spam protection: a hidden honeypot field and a minimum time-to-fill check.
- Rate limit: 5 messages per 10 minutes per IP, held in memory. This is per server instance, so on serverless hosting it is basic protection rather than a guarantee. For a strict limit, back `isRateLimited` in `src/features/contact/rateLimit.ts` with a shared store such as Upstash Redis.
- Without `RESEND_API_KEY` and `CONTACT_TO_EMAIL` the form is disabled and says so, pointing to your email address if one is set. Success is shown only after Resend confirms the send.

## Editing content

All content lives in typed data files. UI components only render it.

| File                       | Content                                              |
| -------------------------- | ---------------------------------------------------- |
| `src/data/site.ts`         | Name, titles, SEO copy, links, career start date     |
| `src/data/navigation.ts`   | Navigation items                                     |
| `src/data/about.ts`        | Highlights, about text, principles                   |
| `src/data/expertise.ts`    | The five expertise cards                             |
| `src/data/projects.ts`     | Projects and full case studies                       |
| `src/data/games.ts`        | Playable game links                                  |
| `src/data/skills.ts`       | Skill categories                                     |
| `src/data/experience.ts`   | Career timeline and education                        |

The experience figure ("Nearly 4 years") is computed from `careerStart` in `site.ts` and updates itself as time passes.

To add a project: add an entry to `projects.ts` (extend `ProjectSlug` in `src/types/index.ts`) and a cover in `src/components/visuals/ProjectCover.tsx`. The route `/work/<slug>`, its metadata, Open Graph image and sitemap entry are generated from the data.

Project covers are conceptual illustrations and are labelled as such. To use real screenshots, place optimised images in `public/` and render them with `next/image` in place of `ProjectCover`; AVIF and WebP output is already enabled.

## Project structure

```
src/
  app/                  Routes: home, /work/[slug], /api/contact, 404, sitemap, robots, icons, OG images
  components/
    ui/                 Buttons, containers, tags, theme toggle, icons
    layout/             Navbar, mobile menu, footer
    animation/          Lenis + GSAP provider, Reveal, HeroIntro, timeline, section links
    sections/           Home page sections
    visuals/            Hero canvas and illustrations
  features/
    case-study/         Case-study page components
    playground/         Playground shell and lazily loaded demos
    contact/            Form, schema, rate limit, email config
  data/                 All site content
  hooks/  lib/  types/
```

## Design and animation notes

- **Theme.** One theme: navy and a single orange (`src/app/globals.css`). Archivo Black for headings, Archivo for body. White text on orange is used only at large sizes (contrast); small text on orange is navy.
- **3D world** (`src/features/world`). The hero is a drivable toy world built with three.js and React Three Fiber: a car that drives itself until "Take the wheel" (WASD/arrows, Space brake, Esc to park; on-screen pad on touch screens), block letters of the name, lamps, trees, and cones and crates you can knock over. It loads only on capable devices after first paint; everyone else sees a still render (`public/images/world/hero.jpg`).
- **Still renders.** `public/images/world/*.jpg` are renders of the same world, used as section backgrounds. Re-render with `/?world=1` to `/?world=4` (fixed cameras) and a full-page screenshot.
- **Sound** (`src/features/sound`). Synthesized with the Web Audio API, no files: click sounds on buttons, links and tabs; hover sound on the skills list and the header; engine and impact sounds while driving. Mute button in the navbar (remembered). Hover sounds ignore content scrolling under a still mouse.
- **Section edges.** Each band's top edge is cut to a shape and traced by an orange stroke that draws in on scroll (`components/ui/edges.ts`, `animation/EdgeStroke.tsx`).
- **GSAP** drives scroll reveals, the giant word and its scribble underline, edge strokes and the career timeline, all through `useGSAP` for cleanup. The hero entrance is CSS so it starts at first paint.
- **Lenis** smooth scrolling runs on GSAP's ticker for mouse users on capable devices only.
- **Reduced motion.** Entrances, Lenis, the live 3D world and CSS animations are all off; still images remain.
- **Arcade** embeds the live games from `src/data/games.ts`; nothing loads from a game until Play is pressed. Posters are screenshots in `public/images/games`.

## Deployment

### Netlify

1. Push the repository to GitHub.
2. In Netlify: Add new site, Import an existing project, pick the repository. `netlify.toml` sets the build command and Node 22; Netlify adds its Next.js runtime automatically.
3. Add the environment variables from `.env.example` under Site configuration, Environment variables, then redeploy.

### Vercel

1. Push the repository to GitHub.
2. Import it at vercel.com/new. The framework is detected automatically.
3. Add the environment variables from `.env.example` in Project Settings.
4. Deploy.

### Any Node host

```bash
pnpm install --frozen-lockfile
pnpm build
pnpm start        # serves on PORT, default 3000
```

Set the environment variables in the host's configuration. The contact route needs a Node.js server runtime, so a fully static export is not supported.

## Known behaviour

An unknown case-study URL such as `/work/does-not-exist` renders the 404 page with a `noindex` tag but returns HTTP 200, because the page shell is streamed before the lookup completes (Next.js Cache Components behaviour). Unknown top-level URLs return a real 404.
