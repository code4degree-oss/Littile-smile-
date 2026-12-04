import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const errors = [];

function fail(message) {
  errors.push(message);
}

function assertExists(relPath, context) {
  const cleanRel = relPath.split('#')[0].split('?')[0].replace(/^\/+/, '');
  if (!cleanRel) return;
  const fullPath = path.join(rootDir, cleanRel);
  if (!fs.existsSync(fullPath)) {
    fail(`Missing file referenced in ${context}: ${relPath}`);
  }
}

const requiredFiles = [
  'index.html',
  'style.css',
  'app.js',
  'smile-wall.js',
  'sitemap.xml',
  'robots.txt',
  'site.webmanifest',
  'vercel.json',
];

for (const file of requiredFiles) {
  if (!fs.existsSync(path.join(rootDir, file))) {
    fail(`Required file missing: ${file}`);
  }
}

// 1. Validate index.html SEO tags, JSON-LD, and local file references
const html = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');

const requiredHtmlPatterns = [
  { name: '<title>', re: /<title>[^<]+<\/title>/i },
  { name: 'meta description', re: /<meta\s+name="description"\s+content="[^"]+"/i },
  { name: 'canonical link', re: /<link\s+rel="canonical"\s+href="https?:\/\/[^"]+"/i },
  { name: 'sitemap link', re: /<link\s+rel="sitemap"[^>]+href="\/sitemap\.xml"/i },
  { name: 'og:title', re: /<meta\s+property="og:title"\s+content="[^"]+"/i },
  { name: 'og:description', re: /<meta\s+property="og:description"\s+content="[^"]+"/i },
  { name: 'og:image', re: /<meta\s+property="og:image"\s+content="https?:\/\/[^"]+"/i },
  { name: 'twitter:card', re: /<meta\s+name="twitter:card"\s+content="[^"]+"/i },
];

for (const check of requiredHtmlPatterns) {
  if (!check.re.test(html)) {
    fail(`index.html is missing ${check.name}`);
  }
}

const jsonLdMatches = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
if (jsonLdMatches.length === 0) {
  fail('index.html is missing application/ld+json structured data');
} else {
  for (const [idx, match] of jsonLdMatches.entries()) {
    try {
      JSON.parse(match[1]);
    } catch (err) {
      fail(`Invalid JSON-LD block #${idx + 1} in index.html: ${err.message}`);
    }
  }
}

for (const match of html.matchAll(/\b(?:src|href)="([^"]+)"/gi)) {
  const ref = match[1].trim();
  if (/^(https?:|tel:|mailto:|data:|#)/i.test(ref)) continue;
  assertExists(ref, 'index.html');
}

// 2. Validate smile-wall.js photo paths
const smileWallJs = fs.readFileSync(path.join(rootDir, 'smile-wall.js'), 'utf8');
for (const match of smileWallJs.matchAll(/"src"\s*:\s*"([^"]+)"/g)) {
  assertExists(match[1], 'smile-wall.js');
}

// 3. Validate style.css asset urls
const css = fs.readFileSync(path.join(rootDir, 'style.css'), 'utf8');
for (const match of css.matchAll(/url\(([^)]+)\)/gi)) {
  const raw = match[1].trim().replace(/^['"]|['"]$/g, '');
  if (!raw || /^(data:|https?:)/i.test(raw)) continue;
  assertExists(raw, 'style.css');
}

// 4. Validate sitemap.xml
const sitemap = fs.readFileSync(path.join(rootDir, 'sitemap.xml'), 'utf8');
if (!sitemap.includes('<urlset') || !/<loc>https?:\/\/[^<]+<\/loc>/.test(sitemap)) {
  fail('sitemap.xml must contain a valid <urlset> with at least one <loc>');
}
for (const match of sitemap.matchAll(/<image:loc>https?:\/\/[^/]+\/([^<]+)<\/image:loc>/g)) {
  assertExists(match[1], 'sitemap.xml');
}

// 5. Validate robots.txt
const robots = fs.readFileSync(path.join(rootDir, 'robots.txt'), 'utf8');
if (!/^User-agent:\s*\*/im.test(robots) || !/^Sitemap:\s*https?:\/\//im.test(robots)) {
  fail('robots.txt must include User-agent and Sitemap directives');
}

// 6. Validate JSON configs
for (const jsonFile of ['site.webmanifest', 'vercel.json']) {
  try {
    const parsed = JSON.parse(fs.readFileSync(path.join(rootDir, jsonFile), 'utf8'));
    if (jsonFile === 'site.webmanifest' && Array.isArray(parsed.icons)) {
      for (const icon of parsed.icons) {
        if (icon.src) assertExists(icon.src, 'site.webmanifest');
      }
    }
  } catch (err) {
    fail(`Invalid JSON in ${jsonFile}: ${err.message}`);
  }
}

if (errors.length > 0) {
  console.error('Verification failed:');
  for (const error of errors) {
    console.error(` - ${error}`);
  }
  process.exit(1);
}

console.log('All SEO, sitemap, JSON-LD, config, and asset checks passed.');
