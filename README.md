# Ramazan Akhmet — personal index

A minimal personal website: the home page is only a name and links. Content lives on independent pages, with project case files under `/work/[slug]`.

Built with Next.js, TypeScript and plain CSS (Tailwind remains available for legacy components).

## Run and verify

```bash
npm ci
npm run dev
npm run lint
npm run build
```

## Content

Edit `data/site.ts` for homepage links, public contact links, projects, and recognition. The About, Now, and Résumé pages are under `app/`. The résumé is a readable, printable HTML page; the legacy PDF is not linked because it was a placeholder. No personal statistics or age appear on the landing page.

## Deploy

Deploy via Vercel using the existing GitHub integration. Configure `NEXT_PUBLIC_SITE_URL` to the canonical production URL. Preview a branch deployment before merging into `main`.
