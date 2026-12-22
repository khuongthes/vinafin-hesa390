import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { siteConfig } from '../site.config.mjs';
import { renderLayout } from '../src/templates/layout.mjs';
import { getToolPages } from '../src/templates/pages-tools.mjs';
import { getExtraPages } from '../src/templates/pages-extra.mjs';
import { getLegalPages } from '../src/templates/pages-legal.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const assetsSrcDir = path.join(rootDir, 'src', 'assets');
const assetsDistDir = path.join(distDir, 'assets');

async function ensureDir(dir) {
  await fs.mkdir(dir, { recursive: true });
}

async function copyAssets() {
  await ensureDir(assetsDistDir);
  const files = await fs.readdir(assetsSrcDir);
  for (const file of files) {
    const src = path.join(assetsSrcDir, file);
    const dst = path.join(assetsDistDir, file);
    const stat = await fs.stat(src);
    if (stat.isFile()) {
      await fs.copyFile(src, dst);
    }
  }
}

function buildSitemapXml(pages) {
  const today = new Date().toISOString().slice(0, 10);
  const urls = pages
    .filter((p) => !p.noindex)
    .map((p) => {
      const priority =
        p.path === '/'
          ? '1.0'
          : p.path.startsWith('/tinh-') || p.path === '/ty-gia-ngoai-te/'
            ? '0.9'
            : p.path.startsWith('/ty-gia/')
              ? '0.8'
              : '0.5';
      const changefreq = p.path.startsWith('/ty-gia') ? 'daily' : 'weekly';
      return `  <url>
    <loc>${siteConfig.siteUrl}${p.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

function buildRobotsTxt() {
  return `User-agent: *
Allow: /

Sitemap: ${siteConfig.siteUrl}/sitemap.xml
`;
}

function buildAdsTxt() {
  const pub = siteConfig.adsense.publisherId?.trim();
  if (pub) {
    const normalized = pub.startsWith('ca-pub-') ? pub.replace(/^ca-/, '') : pub;
    return `google.com, ${normalized}, DIRECT, f08c47fec0942fa0\n`;
  }
  return `# Điền adsense.publisherId trong site.config.mjs rồi chạy npm run build\n# Ví dụ: google.com, pub-0000000000000000, DIRECT, f08c47fec0942fa0\n`;
}

function buildCloudflareHeaders() {
  return `/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: SAMEORIGIN
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  Cache-Control: public, max-age=0, must-revalidate

/assets/*
  Cache-Control: public, max-age=31536000, immutable

/sitemap.xml
  Content-Type: application/xml; charset=utf-8
  Cache-Control: public, max-age=3600

/robots.txt
  Content-Type: text/plain; charset=utf-8
  Cache-Control: public, max-age=3600

/ads.txt
  Content-Type: text/plain; charset=utf-8
  Cache-Control: public, max-age=3600
`;
}

function buildManifest() {
  return JSON.stringify(
    {
      name: siteConfig.siteFullName,
      short_name: siteConfig.siteName,
      description: siteConfig.tagline,
      start_url: '/',
      display: 'standalone',
      background_color: '#f6f8f7',
      theme_color: '#0e6b53',
      lang: 'vi',
      icons: [
        {
          src: '/assets/favicon.svg',
          sizes: 'any',
          type: 'image/svg+xml',
        },
      ],
    },
    null,
    2
  );
}

async function build() {
  const start = Date.now();
  await fs.rm(distDir, { recursive: true, force: true });
  await ensureDir(distDir);
  await copyAssets();

  const pages = [...getToolPages(), ...getExtraPages(), ...getLegalPages()];

  for (const page of pages) {
    const html = renderLayout(page);
    const outPath = path.join(distDir, page.file);
    await ensureDir(path.dirname(outPath));
    await fs.writeFile(outPath, html, 'utf8');
  }

  await Promise.all([
    fs.writeFile(path.join(distDir, 'sitemap.xml'), buildSitemapXml(pages), 'utf8'),
    fs.writeFile(path.join(distDir, 'robots.txt'), buildRobotsTxt(), 'utf8'),
    fs.writeFile(path.join(distDir, 'ads.txt'), buildAdsTxt(), 'utf8'),
    fs.writeFile(path.join(distDir, '_headers'), buildCloudflareHeaders(), 'utf8'),
    fs.writeFile(path.join(distDir, 'manifest.webmanifest'), buildManifest(), 'utf8'),
  ]);

  const elapsed = Date.now() - start;
  console.log(`Built ${pages.length} pages + SEO/Cloudflare assets to dist/ in ${elapsed}ms.`);
}

build().catch((err) => {
  console.error(err);
  process.exit(1);
});
