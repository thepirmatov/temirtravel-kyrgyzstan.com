# Temir Travel — Setup Guide

## 1. Formspree Contact Form (Email)

The contact forms on the site submit to Formspree, which emails you at `temirtravel2024@gmail.com`.

### Setup steps:
1. Go to **https://formspree.io** and sign up (free)
2. Click **+ New Form**, name it "Temir Travel Contact"
3. Set the notification email to `temirtravel2024@gmail.com`
4. Copy your **Form ID** (looks like `xrgjabnk`)
5. Find-and-replace `YOUR_FORM_ID` with your actual ID in these files:
   - `index.html` (line with `action="https://formspree.io/f/YOUR_FORM_ID"`)
   - `tours/culture.html`
   - `tours/jeep.html`
   - `tours/trekking.html`
   - `tours/horse.html`
   - `tours/day.html`

**Free tier**: 50 submissions/month. Upgrade if you need more.

---

## 2. GitHub Pages (Testing)

1. Create a GitHub repo named `temirtravel-kyrgyzstan.com`
2. Push all files: `git init && git add . && git commit -m "Initial" && git push`
3. Go to **Settings → Pages → Deploy from branch → main → / (root)**
4. Your site: `https://yourusername.github.io/temirtravel-kyrgyzstan.com/`

### Custom domain:
1. Go to Settings → Pages → Custom domain → enter `temirtravel-kyrgyzstan.com`
2. At your domain registrar, add these DNS A records:
   ```
   185.199.108.153
   185.199.109.153
   185.199.110.153
   185.199.111.153
   ```
3. Add a CNAME record: `www` → `yourusername.github.io`
4. Enable "Enforce HTTPS" in GitHub Pages settings

---

## 3. DigitalOcean Deployment

When ready to move from GitHub Pages to DigitalOcean:

**Option A — App Platform (easiest):**
1. Push code to GitHub
2. Go to DigitalOcean → App Platform → New App → GitHub repo
3. Deploy as a static site (no build command needed)
4. Cost: ~$3/month

**Option B — Droplet with nginx:**
1. Create Ubuntu droplet ($6/month)
2. Install nginx: `sudo apt install nginx`
3. Upload files to `/var/www/html/`
4. Configure nginx for your domain
5. Add SSL with Let's Encrypt: `sudo certbot --nginx -d temirtravel-kyrgyzstan.com`

### Email on DigitalOcean (upgrade from Formspree):
When you want your own email backend, create a simple `send.php` or Node.js endpoint
using PHPMailer or Nodemailer with Gmail SMTP or SendGrid.

---

## 4. Files Overview

```
index.html              ← Main homepage
tours/
  culture.html          ← Culture Tour page
  jeep.html             ← Jeep Tour page
  trekking.html         ← Trekking Tour page
  horse.html            ← Horse Riding page
  day.html              ← 3-Day Tour page
pages/
  gallery.html          ← Photo gallery
src/
  css/
    main.css            ← All styles (imports gallery.css + tours.css)
    gallery.css         ← Gallery-specific styles
    swiper-bundle.min.css
  js/
    main.js             ← Main JavaScript (nav, video, swipers, contact form)
    swiper-bundle.min.js
  images/               ← All site images
  audio/                ← Background music files (optional)
tours/src/
  tours.css             ← Tour page styles
  tours.js              ← Tour page JavaScript (accordion, booking modal)
```

---

## 5. Updating Tour Prices

Prices are visible in two places per tour:

1. **index.html** — tour card grid (search for `From $`)
2. **tours/[tourname].html** — the tour info bar

Update both when prices change.

---

## 6. Adding New Photos to Gallery

Add images to `pages/src/images/gallery/` then add a new entry in `pages/gallery.html`:
```html
<div class="gallery-item">
  <img src="./src/images/gallery/your-photo.jpg" alt="Kyrgyzstan" loading="lazy">
</div>
```
