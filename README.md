# SRISHTIARYA Education — Website (light education theme)

Open `index.html` in a browser. Tailwind CSS is pre-compiled (`assets/css/site.css`) — no CDN needed. Only Google Fonts load online.

## 1. Edit your details  → `assets/js/main.js` (top `CONFIG` block)
- `whatsapp` (country code, no +), `phoneDisplay`, `email`, `address`, `website`
- `newsletterEndpoint` (optional Formspree / Apps Script URL to collect subscriber emails)

## 2. SEO — set your real domain
Domain is currently `https://www.srishtiarya.com`. If different, search & replace it in:
all `*.html` (canonical / og / JSON-LD), `sitemap.xml`, `robots.txt`.
Submit `sitemap.xml` in Google Search Console. Add phone/address to the JSON-LD in each page once final.

## 3. Photos
- Directors: replace `assets/img/director-ajay.svg` and `director-anand.svg` with real photos (portrait 4:5, e.g. .jpg — update the file name in the HTML).
- Other illustrations are in `assets/img/*.svg`; swap with real photos any time.
- Social preview image: `assets/img/og-image.jpg` (1200×630).

## 4. Pages
index · about · services · programs · how-we-work · partners · news · contact · 404

## Hosting
Static — upload the whole folder to Netlify, Vercel, cPanel or GitHub Pages.
