# Anant Arora — Portfolio

A dark-first, multi-route personal portfolio for Anant Arora. The site presents independent product work, academic direction, technical foundations, achievements, interests, contact information, and a print-ready résumé without fabricated testimonials, metrics, or links.

## Technology stack

- Next.js App Router and React
- TypeScript with strict checking
- Tailwind CSS v4
- shadcn/ui with Radix primitives
- Lucide icons
- Motion for restrained transitions
- next-themes for dark and light themes
- Zod validation and a Next.js Server Action for contact
- Optional Resend delivery with a mailto fallback

## Local development

Requirements: Node.js 20.9 or newer and pnpm.

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

The email variables are optional for local development. Without them, the contact form validates normally and offers a mailto fallback.

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | No | Enables server-side message delivery through Resend. |
| `CONTACT_TO_EMAIL` | No | Destination address for contact-form submissions. |

Never commit real keys. External SDK initialization happens inside the server action so missing variables do not break static generation or production builds.

## Editing content

Portfolio content is centralized under `src/data/`:

- `portfolio.ts` — identity, education, story, interests, timeline, strengths, and site URL
- `projects.ts` — typed project case studies and verified links
- `skills.ts` — skill groups and editable levels
- `achievements.ts` — achievements and homepage statistics
- `socials.ts` — GitHub, LinkedIn, and email links
- `types.ts` — shared TypeScript interfaces

Search for `VERIFY BEFORE PUBLISHING` before launch. These comments identify information that should be reconfirmed even when it was sourced from the supplied résumé.

## Adding a project

1. Add one object to the `projects` array in `src/data/projects.ts`.
2. Use a unique lowercase, hyphenated `slug`.
3. Complete every `Project` field, including problem, solution, features, process, challenges, lessons, and metrics.
4. Set unavailable URLs to `null`; the interface will show “Coming soon” instead of a dead link.
5. Add a local visual under `public/projects/` and reference it from the `image` field.
6. Run `pnpm typecheck`, `pnpm lint`, and `pnpm build`. The route is statically generated automatically.

## Replacing project images

Replace the corresponding file in `public/projects/`, or add a new local image and update the project’s `image` and `imageAlt` fields. Prefer a 16:10 or 16:9 composition at 1200px wide or larger. Keep alt text descriptive and do not hotlink third-party screenshots.

## Updating the résumé

Replace `public/resume.pdf` with the final PDF, keeping the filename unchanged. The `/resume` route provides both a print-ready HTML version and the original PDF download. If the PDF is removed, the page continues to build and displays “Résumé coming soon.”

## Updating social links

Edit `src/data/socials.ts`. Use a full URL for public profiles. Set a URL to `null` when unavailable so the interface renders an honest unavailable state.

## Verification commands

```bash
pnpm lint
pnpm typecheck
pnpm build
```

## Deploying to Vercel

Production: <https://anant-arora-portfolio.vercel.app>

### Dashboard

1. Push the repository to GitHub.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Keep the detected framework as **Next.js** and the build command as `pnpm build`.
4. Add `RESEND_API_KEY` and `CONTACT_TO_EMAIL` under **Project Settings → Environment Variables** if direct contact delivery is wanted.
5. Deploy. If the production domain changes, update `siteConfig.siteUrl` in `src/data/portfolio.ts` and deploy once more.

### CLI

```bash
pnpm dlx vercel
pnpm dlx vercel --prod
```

Add the two optional environment variables in Vercel before the production command if contact delivery should use Resend.

## Pre-launch checklist

Use `CONTENT_CHECKLIST.md` for the full content audit. At minimum, confirm every `VERIFY BEFORE PUBLISHING` field, test the contact destination, check every public repository for secrets, and review the résumé PDF for information that should be public.
