# ASTech — Developer Website

A complete, production-ready, fully responsive website for the **ASTech** mobile
app development brand. Built with **plain HTML5, CSS3 and vanilla JavaScript** —
no frameworks, no build step. Ready to upload directly to **GitHub Pages** and
use as your **Google Play Developer Website** and **Google AdMob verification
website**.

- Dark, premium, glassmorphism UI with animated gradients
- Animated counters, scroll reveal, sticky navbar, mobile menu, FAQ accordion
- Full SEO: meta tags, Open Graph, Twitter Cards, JSON-LD, `robots.txt`, `sitemap.xml`
- `app-ads.txt` for AdMob verification
- Accessible (keyboard focus, skip link, `prefers-reduced-motion` respected)
- Optimised for Lighthouse 95+ (system-font fallback, lazy images, deferred JS)

---

## 1. Project structure

```
astech-website/
├── index.html            # All sections (single-page site)
├── style.css             # All styles + responsive + animations
├── script.js             # Nav, counters, reveal, accordion, back-to-top
├── app-ads.txt           # AdMob verification (replace Publisher ID)
├── robots.txt            # Search-engine directives + sitemap link
├── sitemap.xml           # Section URLs for search engines
├── favicon.ico           # Multi-size favicon
├── .nojekyll             # Tell GitHub Pages to serve files as-is
├── README.md             # This file
└── assets/
    ├── logo.svg
    ├── hero-image.svg
    ├── future-app.svg
    ├── track-treat.png       # App screenshot
    ├── og-image.png          # 1200×630 social share image
    ├── apple-touch-icon.png
    ├── favicon-32.png
    └── icons/                # UI icons (android, apple, flutter, etc.)
```

---

## 2. Quick local preview

Because everything is static, just open `index.html` in a browser.
For an exact match to production (so relative paths behave), serve it locally:

```bash
cd astech-website
python3 -m http.server 8080
# then open http://localhost:8080
```

---

## 3. Upload to GitHub

You can use the **web interface** (no Git required) or the **command line**.

### Option A — GitHub website (easiest)
1. Sign in at <https://github.com> and click **New** to create a repository.
2. Name it (for a root-domain project site, use `YOUR-USERNAME.github.io`;
   otherwise any name like `astech-website` works — see step 4 about paths).
3. Leave it **Public**, click **Create repository**.
4. On the repo page click **uploading an existing file**.
5. Drag **all files and the `assets` folder** from `astech-website/` into the
   upload area. Make sure `.nojekyll` is included (enable "show hidden files").
6. Click **Commit changes**.

### Option B — Command line
```bash
cd astech-website
git init
git add .
git commit -m "Initial ASTech website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/astech-website.git
git push -u origin main
```

---

## 4. Enable GitHub Pages

1. In your repo, go to **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. Set **Branch** to `main` and folder to `/ (root)`. Click **Save**.
4. Wait ~1 minute. Your site will be live at one of:
   - `https://YOUR-USERNAME.github.io/` (if the repo is named `YOUR-USERNAME.github.io`)
   - `https://YOUR-USERNAME.github.io/astech-website/` (any other repo name)

GitHub Pages is served over **HTTPS** by default, which satisfies Google Play's
requirement for a secure developer website.

> **Using a custom domain (e.g. `astech.dev`)?**
> In **Settings → Pages → Custom domain**, enter your domain and follow the DNS
> steps. Then create a file named `CNAME` in the repo containing just your domain
> (e.g. `astech.dev`).

---

## 5. Replace the placeholder URLs

The site ships with `https://astech.dev/` as the example URL. Update it to your
real address so SEO tags, the sitemap and social previews are correct.

**Find & replace `https://astech.dev` → your live URL** in these files:
- `index.html` — `canonical`, all `og:` and `twitter:` tags, and the JSON-LD block
- `sitemap.xml` — every `<loc>` entry
- `robots.txt` — the `Sitemap:` line

If your site lives in a sub-path (e.g. `.../astech-website/`), include that path
too, e.g. `https://YOUR-USERNAME.github.io/astech-website/`.

> Tip: most editors do project-wide find & replace (VS Code: `Ctrl/Cmd + Shift + H`).

---

## 6. Replace the AdMob Publisher ID (`app-ads.txt`)

`app-ads.txt` currently contains a placeholder:

```
google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0
```

1. Sign in to **AdMob** → **Settings → Account information**.
2. Copy your **Publisher ID** (format `pub-0000000000000000`).
3. Open `app-ads.txt` and replace `pub-XXXXXXXXXXXXXXXX` with your ID.
   Keep the rest of the line exactly the same (`google.com`, `DIRECT`, and the
   certification authority ID `f08c47fec0942fa0`).
4. Commit the change so the file is live at
   `https://YOUR-LIVE-URL/app-ads.txt`.

> If you use other ad networks, add one line per network as they specify.

---

## 7. Verify AdMob (`app-ads.txt`)

Google matches `app-ads.txt` against the **developer website URL listed on your
app's Google Play store listing**, so those must point to the same domain.

1. In **Google Play Console**, open your app → **Store presence → Store listing
   → Store settings**, and set the **Website** to your live site URL.
2. In **AdMob**, go to **Apps → View all apps → app-ads.txt**.
3. Click **Check for updates**. AdMob will crawl `https://YOUR-LIVE-URL/app-ads.txt`.
4. Status changes to **Verified** once the crawl succeeds (this can take up to
   ~24 hours after the file is live and the Play listing points to your domain).

Checklist for a clean verification:
- [ ] File is reachable at the **root**: `https://YOUR-LIVE-URL/app-ads.txt`
- [ ] Publisher ID matches your AdMob account exactly
- [ ] Your Play listing **Website** field uses the **same domain**
- [ ] Site is served over **HTTPS** (GitHub Pages does this automatically)

---

## 8. Connect the site to Google Play (Developer Website)

Google Play lets you use this site both as your **developer contact website** and
as the **per-app website**.

**Developer-level (account):**
1. In **Play Console**, open **Settings → Developer account → Account details**
   (or **Developer page**).
2. Add your live URL under the website/contact fields and save.

**App-level (store listing):**
1. Open your app → **Grow → Store presence → Store listing**.
2. Under **Store settings / Contact details**, set **Website** to your live URL.
3. Make sure the **Privacy Policy** URL points to your policy. This site has a
   Privacy section with a direct anchor:
   `https://YOUR-LIVE-URL/#privacy`
4. Save and roll out the changes.

Because the Privacy Policy and Terms are real, dedicated sections with anchors
(`#privacy`, `#terms`), you can link to them directly from the Play Console and
from within your apps.

---

## 9. Customise the content

Everything is plain text you can edit safely:

| What to change | Where |
| --- | --- |
| Brand name / copy | `index.html` (search the section comments, e.g. `2. HERO`) |
| Stats numbers | `index.html` → `data-count` and `data-suffix` on `.stat__num` |
| Google Play link | `index.html` → the `.btn--play` link (`href="https://play.google.com/store"`) |
| Email address | `index.html` → search `astech.dev@gmail.com` |
| GitHub / LinkedIn | `index.html` → search `github.com/astech-dev` |
| Colours | `style.css` → `:root` variables at the top |
| App screenshot | replace `assets/track-treat.png` (keep a similar aspect ratio) |
| Social share image | replace `assets/og-image.png` (1200×630) |

### Colour tokens (`style.css` → `:root`)
```css
--bg:        #0F172A;   /* page background   */
--card:      #1E293B;   /* card surfaces     */
--primary:   #2563EB;   /* primary accent    */
--accent:    #38BDF8;   /* bright accent     */
--secondary: #7C3AED;   /* secondary accent  */
--text:      #F8FAFC;   /* text              */
```

---

## 10. Performance & SEO notes (Lighthouse 95+)

- **Fonts** load with `display=swap` and `preconnect`; text stays visible while
  fonts load. Want zero render-blocking? Self-host the fonts or delete the
  Google Fonts `<link>`s — the CSS already falls back to clean system fonts.
- **Images** below the fold use `loading="lazy"`; the hero uses
  `fetchpriority="high"`. All `<img>` tags have explicit `width`/`height` to
  avoid layout shift (good CLS).
- **JavaScript** is a single small deferred file with no dependencies.
- **Structured data** (Organization, WebSite, SoftwareApplication, FAQPage) is
  embedded as JSON-LD for rich results.
- After deploying, test at <https://pagespeed.web.dev> and validate rich results
  at <https://search.google.com/test/rich-results>.

---

## 11. License / usage

This site was generated as a starting point for the ASTech brand. All copy,
imagery and structure are yours to modify. Fonts are provided by Google Fonts
under the SIL Open Font License.

---

### Deployment checklist
- [ ] Uploaded all files + `assets/` (including `.nojekyll`)
- [ ] GitHub Pages enabled and site loads over HTTPS
- [ ] Replaced `https://astech.dev` with your real URL everywhere (§5)
- [ ] Updated `app-ads.txt` Publisher ID (§6)
- [ ] Play listing **Website** points to your domain (§7–8)
- [ ] Privacy (`#privacy`) and Terms (`#terms`) linked in Play Console (§8)
- [ ] Ran Lighthouse / PageSpeed and confirmed 95+ (§10)
