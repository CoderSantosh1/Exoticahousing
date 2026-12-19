# Exotica Housing – exoticahousing.in (Next.js)

Same design, content and URLs as the live site.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## URLs and redirects
- All live URLs are kept: `/about`, `/residential`, `/exotica-one32/` (with slash), `/job-detail?job=…`, `/events-gallery?event_category_id=…`, etc.
- Old `.php` URLs 301 to the clean URLs (one hop) – see `next.config.ts` (`legacy` list).
- Broken links from the URL audit are fixed with 301s: `/exotica-dreamville(.php)` → `/dreamville`, `/exotica-one32/disclaimer` → `/disclaimer`, `/exotica-one32/sitemap` → `/sitemap`, `/www.exoticahousing.in` → `/`, `/index(.php)` → `/`.
- Trailing slashes are handled in `proxy.ts` (`/exotica-one32` → `/exotica-one32/`, every other `/path/` → `/path`).
- `public/sitemap.xml` lists every page (incl. sitemap, events gallery, job pages). `public/robots.txt` matches the live file.

## Forms
Forms post to `/api/enquiry` and `/api/career`. Set `LEAD_FORWARD_URL` / `CAREER_FORWARD_URL` (see `env.example`) to send leads to your CRM or mail script; without them leads are only logged on the server.

## Structure
- `app/<route>/page.tsx` + `components/tw/` – every page is a React + Tailwind component. Lists (jobs, events, awards, CSR, media) live in `content/*.json`.
- `content/media-items.json` – Media coverage, News, Events and Videos on /media.
- `public/fonts` – the live site's fonts, used by `app/tw.css`.
- `lib/` – project titles, job and event lists, and the form rules.
