# AURKO Production Deployment Checklist

Use this checklist when moving AURKO from the AI Studio preview environment to your verified custom domain.

> **Current Status**: Not yet deployed to a public custom domain. `VITE_SITE_URL` is intentionally empty, so canonical URLs, `og:url`, and populated sitemap entries are withheld until the real HTTPS domain is configured.

## 1. Domain & Environment Variable
- [ ] Point your custom domain DNS (`A` / `CNAME`) to your production host.
- [ ] Set `VITE_SITE_URL` in your production build environment to the exact HTTPS origin with **no trailing slash** (for example, `VITE_SITE_URL=https://yourdomain.com`).
- [ ] Never use `localhost`, an IP address, `example.com`, or an AI Studio preview URL (`*.run.app`) as `VITE_SITE_URL`.

## 2. HTTPS, Canonical Redirects & SPA Fallback
- [ ] Force **HTTP → HTTPS** (`301` redirect) at your hosting/CDN layer.
- [ ] Choose **one** canonical host (`apex` → `www` or `www` → `apex` with `301` redirect).
- [ ] Configure SPA fallback so all 7 valid routes serve `/index.html` with `HTTP 200`:
  - `/`
  - `/destinations`
  - `/journal`
  - `/stays-flights`
  - `/hosted-trips`
  - `/about`
  - `/contact`
- [ ] Unknown routes render the built-in 404 screen tagged `<meta name="robots" content="noindex, nofollow">`.

### Hosting Provider Examples
- **Vercel (`vercel.json`)**:
  ```json
  {
    "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
  }
  ```
  (Vercel automatically forces HTTPS and lets you redirect `www`/apex in Project → Domains.)
- **Netlify / Cloudflare Pages (`public/_redirects`)**:
  ```text
  /*  /index.html  200
  ```
  (Enable Always Use HTTPS and canonical domain redirect in your dashboard.)
- **Nginx**:
  ```nginx
  location / {
    try_files $uri $uri/ /index.html;
  }
  ```
  (Use Certbot/TLS termination with `return 301 https://$host$request_uri;` on port 80.)

## 3. Build, Sitemap, Robots & Indexing
- [ ] Run a production build with `VITE_SITE_URL` configured (`prebuild` populates `public/sitemap.xml` with all 7 valid routes and writes `Sitemap: https://yourdomain.com/sitemap.xml` into `public/robots.txt`):
  ```bash
  VITE_SITE_URL=https://yourdomain.com npm run build
  ```
- [ ] Optionally run strict verification before publishing:
  ```bash
  VITE_SITE_URL=https://yourdomain.com npm run sitemap
  ```
- [ ] Verify live `https://yourdomain.com/sitemap.xml`, `https://yourdomain.com/robots.txt`, `<link rel="canonical">`, and `og:url`.
- [ ] Submit `https://yourdomain.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools.

## 4. Video Credits Double-Check (Before Public Launch)
- [ ] Open `https://www.pexels.com/video/boat-on-river-in-india-13860679/` in a regular browser and record the creator name (and exact filming location if listed).
- [ ] Open `https://www.pexels.com/video/34742689/` in a regular browser and record the creator name.
- [ ] Update `src/data/heroFilmChapters.ts` with verified names and keep any unconfirmed filming locations labeled as representative footage.

## 5. Contact, Privacy & Dependencies
- [ ] Confirm `aurkoprotyoy@gmail.com` receives mail cleanly.
- [ ] Contact form currently prepares a UTF-8 `mailto:` draft (with a Copy Draft fallback) — no backend delivery, cookies, analytics, or tracking scripts are active.
- [ ] If you later add analytics or server-side contact delivery, add a clear privacy notice and spam/rate-limit protection first.
- [ ] This template uses `bun.lock`; run `bun audit` (or generate a lockfile in CI with `npm i --package-lock-only && npm audit`) before public deployment since `npm` in this container requires a `package-lock.json`.
