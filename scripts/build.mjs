import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const DEFAULT_SITE_URL = 'https://littile-smile.vercel.app';

/**
 * Resolves the canonical public URL from explicit SITE_URL or Vercel env vars.
 */
function resolveSiteUrl() {
  const explicit = process.env.SITE_URL?.trim();
  if (explicit) {
    return explicit.replace(/\/+$/, '');
  }
  if (process.env.VERCEL_ENV === 'production' && process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL.replace(/^https?:\/\//, '').replace(/\/+$/, '')}`;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL.replace(/^https?:\/\//, '').replace(/\/+$/, '')}`;
  }
  return DEFAULT_SITE_URL;
}

const siteUrl = resolveSiteUrl();
const today = new Date().toISOString().slice(0, 10);

fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(distDir, { recursive: true });

const publicFiles = [
  'index.html',
  'style.css',
  'app.js',
  'smile-wall.js',
  'sitemap.xml',
  'robots.txt',
  'site.webmanifest',
];

const urlAwareFiles = new Set(['index.html', 'sitemap.xml', 'robots.txt']);

for (const file of publicFiles) {
  const srcPath = path.join(rootDir, file);
  const destPath = path.join(distDir, file);
  if (!fs.existsSync(srcPath)) {
    throw new Error(`Missing required public file: ${file}`);
  }

  if (urlAwareFiles.has(file)) {
    let content = fs.readFileSync(srcPath, 'utf8');
    content = content.replaceAll(DEFAULT_SITE_URL, siteUrl);
    if (file === 'sitemap.xml') {
      content = content.replace(/<lastmod>[^<]+<\/lastmod>/g, `<lastmod>${today}</lastmod>`);
    }
    fs.writeFileSync(destPath, content, 'utf8');
  } else {
    fs.copyFileSync(srcPath, destPath);
  }
}

const assetsSrc = path.join(rootDir, 'assets');
const assetsDest = path.join(distDir, 'assets');
fs.cpSync(assetsSrc, assetsDest, { recursive: true });

console.log(`Built dist/ for ${siteUrl} (lastmod ${today})`);
