import fs from 'node:fs';
import path from 'node:path';

const ROUTES = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/destinations', priority: '0.9', changefreq: 'monthly' },
  { path: '/journal', priority: '0.9', changefreq: 'monthly' },
  { path: '/stays-flights', priority: '0.7', changefreq: 'monthly' },
  { path: '/hosted-trips', priority: '0.7', changefreq: 'monthly' },
  { path: '/about', priority: '0.8', changefreq: 'monthly' },
  { path: '/contact', priority: '0.7', changefreq: 'yearly' },
];

const NON_PRODUCTION_HOST_RE =
  /^(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])$|^\d{1,3}(\.\d{1,3}){3}$|(^|\.)(run\.app|web\.app|firebaseapp\.com|vercel\.app|netlify\.app|example\.com|example\.org|test|local)$|(ais-dev-|ais-pre-|preview|staging)/i;

function getVerifiedOrigin(raw) {
  const value = (raw || '').trim();
  if (!value) return null;
  try {
    const parsed = new URL(value);
    if (
      parsed.protocol !== 'https:' ||
      !parsed.hostname.includes('.') ||
      NON_PRODUCTION_HOST_RE.test(parsed.hostname)
    ) {
      return null;
    }
    return parsed.origin;
  } catch {
    return null;
  }
}

const strict = process.argv.includes('--strict');
const rawUrl = process.env.VITE_SITE_URL || '';
const origin = getVerifiedOrigin(rawUrl);

if (!origin) {
  if (strict) {
    console.error(
      'Aborted: VITE_SITE_URL must be a real verified HTTPS production domain (no localhost, IP, staging, or preview URLs).'
    );
    process.exit(1);
  }

  const placeholderXml = `<?xml version="1.0" encoding="UTF-8"?>
<!--
  Production sitemap intentionally awaiting a verified HTTPS production domain (VITE_SITE_URL).
  Do NOT put localhost, staging, or AI Studio preview URLs here.
  Set VITE_SITE_URL=https://your-verified-domain.com before building, or run:
    VITE_SITE_URL=https://your-verified-domain.com npm run sitemap
  Indexable public routes (${ROUTES.length} total; 404 excluded):
${ROUTES.map((r) => `    - ${r.path}`).join('\n')}
-->
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>
`;
  const placeholderRobots = `User-agent: *
Allow: /

# Production sitemap URL intentionally omitted until VITE_SITE_URL is set to a verified HTTPS domain.
`;
  fs.writeFileSync(path.resolve('public/sitemap.xml'), placeholderXml, 'utf8');
  fs.writeFileSync(path.resolve('public/robots.txt'), placeholderRobots, 'utf8');
  console.log(
    rawUrl.trim()
      ? 'Skipped production sitemap URLs: VITE_SITE_URL is not a verified HTTPS production domain.'
      : 'VITE_SITE_URL not set; wrote safe domain-free sitemap.xml and robots.txt.'
  );
  process.exit(0);
}

const today = new Date().toISOString().slice(0, 10);
const urls = ROUTES.map(
  (r) =>
    `  <url>\n    <loc>${origin}${r.path}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${r.changefreq}</changefreq>\n    <priority>${r.priority}</priority>\n  </url>`
).join('\n');

const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
const robots = `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`;

fs.writeFileSync(path.resolve('public/sitemap.xml'), xml, 'utf8');
fs.writeFileSync(path.resolve('public/robots.txt'), robots, 'utf8');
console.log(`Generated sitemap.xml and robots.txt for ${origin} (${ROUTES.length} routes).`);
