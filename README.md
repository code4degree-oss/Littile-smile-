# Little Smiles — Children’s Dental Care Website

Static website for **Little Smiles** (children’s dental wing of Dr. Kate’s Dental Care & Implant Centre, Indrayani Nagar, Bhosari, Pune), configured with SEO metadata, sitemap, structured data, and automated CI/CD for free deployment on Vercel.

---

## What Was Added for SEO & Sitemap

- **`sitemap.xml`** — XML sitemap including the site URL and image entries (`meadow.webp`, `first-visit.webp`, `cartoon-club.webp`).
- **`robots.txt`** — Allows search engine crawling and points crawlers to `/sitemap.xml`.
- **`site.webmanifest`** — Web app manifest with icons and theme colors (`#fffcf4`).
- **SEO & Social Meta Tags in `index.html`**:
  - Title, meta description, keywords, author, `robots` directive, and Pune/Maharashtra geo tags (`geo.region`, `geo.placename`).
  - Canonical URL (`<link rel="canonical">`) and sitemap link (`<link rel="sitemap">`).
  - Open Graph tags (`og:*`) for rich previews when shared on WhatsApp, Facebook, and LinkedIn.
  - Twitter Card tags (`twitter:*`).
  - **JSON-LD Structured Data (`application/ld+json`)** for `Dentist` (clinic name, Dr. Pranjali Kate, Bhosari address, phone `+918055251205`, Google Maps link, parent clinic) and `FAQPage` (matching the First Visit FAQs).
- **Automatic Live Domain Injection (`scripts/build.mjs`)**:
  - When deployed on Vercel, `scripts/build.mjs` automatically reads `VERCEL_PROJECT_PRODUCTION_URL` (or `VERCEL_URL` for previews, or a custom `SITE_URL` environment variable) and rewrites `canonical`, `og:url`, `og:image`, `twitter:image`, JSON-LD URLs, `sitemap.xml`, and `robots.txt` to match your exact live domain.

---

## Free Vercel Deployment Guide (Step-by-Step)

1. **Create / Sign in to Vercel (Free Hobby Plan)**
   - Go to [https://vercel.com/signup](https://vercel.com/signup) and choose **Continue with GitHub**.
   - Sign in with the GitHub account that owns `code4degree-oss/Littile-smile-`.
2. **Import Your GitHub Repository**
   - Go to [https://vercel.com/new](https://vercel.com/new).
   - Under **Import Git Repository**, find **`code4degree-oss/Littile-smile-`** and click **Import**.
   - *(If you don't see it, click **Adjust GitHub App Permissions** and grant access to `Littile-smile-`.)*
3. **Configure Project Settings**
   - **Project Name**: `littile-smile` (or any free name you like).
   - **Framework Preset**: Keep `Other` (Vercel automatically detects `vercel.json`).
   - **Root Directory**: `./`
   - **Build and Output Settings**: Leave at defaults — `vercel.json` already sets:
     - Build Command: `node scripts/build.mjs`
     - Output Directory: `dist`
4. **Deploy**
   - Click **Deploy**.
   - Within ~15 seconds, Vercel builds `dist/` with your real `.vercel.app` URL injected into `sitemap.xml`, `robots.txt`, canonical link, and social tags, and gives you your live HTTPS URL!

---

## How CI/CD Works ("Changes Here -> Live There")

Once you import the repository in Vercel, **two automations** work together:

1. **GitHub Actions CI (`.github/workflows/ci-cd.yml`)**
   - Runs automatically on every push or pull request to `main`.
   - Executes `node scripts/verify.mjs` to validate HTML SEO tags, JSON-LD syntax, `sitemap.xml`, `robots.txt`, `vercel.json`, `site.webmanifest`, and verify that every image/CSS/script file reference exists.
   - Executes `node scripts/build.mjs` to ensure the production `dist/` output builds cleanly.
2. **Vercel Automatic Deployments (CD)**
   - Because Vercel is connected to your GitHub repo, every push to `main` automatically deploys to your live production URL, and every branch/PR gets an automatic Preview URL.

### Pushing Local Changes in One Command

After editing any file locally (like `index.html`, `smile-wall.js`, or images in `assets/`):

```powershell
.\publish.ps1 "Describe your change here"
```

Or using standard Git commands:

```powershell
git add -A
git commit -m "Describe your change here"
git push origin main
```

Both methods push to GitHub `main`, triggering GitHub Actions CI + automatic Vercel redeployment.

### Optional: Deploy Directly from GitHub Actions Instead of Vercel Git Auto-Deploy

By default, Vercel's built-in Git integration deploys automatically without needing tokens. If you ever want GitHub Actions to run the deploy step itself (only after CI passes):
1. In GitHub repo **Settings -> Secrets and variables -> Actions -> Secrets**, add `VERCEL_TOKEN`, `VERCEL_ORG_ID`, and `VERCEL_PROJECT_ID`.
2. In **Variables**, add `ENABLE_GHA_VERCEL_DEPLOY` = `true`.
3. In Vercel Project Settings -> Git, disable automatic Git deployments to avoid duplicate deploys.

---

## Post-Deploy SEO Checklist

1. Open `https://<your-vercel-domain>/sitemap.xml` and `https://<your-vercel-domain>/robots.txt` to confirm they show your live URL.
2. Submit your sitemap in [Google Search Console](https://search.google.com/search-console) (`sitemap.xml`).
3. Test structured data using [Google Rich Results Test](https://search.google.com/test/rich-results).
4. Preview how links look on WhatsApp/Facebook using [Meta Sharing Debugger](https://developers.facebook.com/tools/debug/).
