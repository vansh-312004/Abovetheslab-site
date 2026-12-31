# Above The Slab — Studio Website

A static, minimal, editorial single-page website for **Above The Slab**, an architecture and interior design studio based in Ahmedabad, Gujarat, India.

Built with clean **HTML5**, **CSS3**, **vanilla JavaScript**, and **GSAP + ScrollTrigger** — no backend, database, framework, or build step required.

---

## Project Structure

```text
above-the-slab/
├── index.html                    # Main semantic HTML page (all 7 sections)
├── css/
│   └── style.css                 # Brand palette, editorial layout, responsive styles
├── js/
│   ├── main.js                   # Central config, projects array, lightbox, WhatsApp form
│   └── animations.js             # GSAP & ScrollTrigger animations (reduced-motion safe)
├── images/
│   ├── logo.png                  # Cropped transparent logo from your original upload
│   ├── logo-original.jpg         # Backup copy of the original uploaded logo file
│   ├── apple-touch-icon.png      # Square brand emblem icon (64×64)
│   ├── hero.jpg                  # Hero background photograph (placeholder reference)
│   ├── about.jpg                 # About section photograph (placeholder reference)
│   ├── og-cover.jpg              # Social sharing preview image (1200×675)
│   └── projects/
│       ├── project-01.jpg        # Landscape 16:9 / 16:10 placeholder
│       ├── project-02.jpg        # Portrait 3:4 placeholder
│       ├── project-03.jpg        # Landscape 4:3 placeholder
│       ├── project-04.jpg        # Portrait 3:4 placeholder
│       └── project-05.jpg        # Wide feature 16:9 placeholder
├── favicon.ico                   # Browser tab icon built from your logo emblem
└── README.md
```

---

## 1. How to Change the Logo

Your uploaded logo was cleanly cropped with a transparent background and saved to `images/logo.png` (exact original colors and proportions preserved).

To swap in a higher-resolution SVG or PNG later:
1. Replace `images/logo.png` with your new transparent-background logo file (keeping the filename `logo.png` — or update the two `<img>` `src` paths in `index.html`).
2. Update the `width` and `height` attributes on the `.brand-logo img` and `.footer-logo img` elements in `index.html` to match the new file's aspect ratio.
3. On dark backgrounds (transparent hero header and deep espresso footer), CSS gently switches the logo to monochrome warm ivory using `filter: brightness(0) invert(0.98)` so it stays legible. If you prefer showing the original color logo on a light surface or providing a separate light logo file, edit `.brand-logo img` and `.footer-logo img` in `css/style.css`.

---

## 2. How to Replace Project Photographs

The architectural photos currently in `images/` and `images/projects/` are **placeholder reference imagery** and should be replaced with Above The Slab's real commissioned photography before publishing.

1. Export optimized images (`.webp` or `.jpg`, ideally under ~250 KB each):
   - Hero image: landscape `16:9` (around `1600–1920px` wide)
   - About image: portrait `3:4` (around `900–1200px` wide)
   - Project images: match the orientation noted in `js/main.js` (`is-landscape`, `is-portrait`, `is-classic`, `is-feature`)
2. Place them inside `images/projects/` (or overwrite the existing filenames).
3. If you use `.webp` instead of `.jpg`, update the `image:` path in `js/main.js` (and `images/hero.jpg` / `images/about.jpg` in `index.html`).

---

## 3. How to Update Project Details

Open `js/main.js` and edit the `PROJECTS` array near the top of the file:

```javascript
const PROJECTS = [
  {
    title: 'Your Project Name',
    category: 'Residential Interior',
    filterGroup: 'Residential', // 'Residential', 'Interior Design', or 'Architecture'
    location: 'Ahmedabad, India',
    image: 'images/projects/project-01.webp',
    width: 1600,
    height: 1000,
    frameClass: 'is-landscape',     // is-landscape | is-portrait | is-classic | is-feature
    layoutClass: 'layout-wide-left',// layout-wide-left | layout-tall-right | layout-tall-left | layout-wide-right | layout-feature-center
    description: 'Short editorial summary displayed inside the project lightbox.'
  }
];
```

The portfolio gallery and interactive lightbox update automatically from this array.

Once you replace the placeholder photos with real studio photography, remember to remove the placeholder disclaimer text inside `.portfolio-note` and `.lightbox-placeholder-note` in `index.html`.

---

## 4. How to Add Before & After Images

The **Before & After** drag-reveal slider between **About Us** and **Services** currently uses warm architectural gradient placeholders so you can see and test the interaction right away.

To add your real client photos:

1. **Prepare matching photographs:**
   - Capture or export both photos from the **exact same camera angle and framing** so the transition aligns seamlessly when dragged.
   - Use landscape photos (recommended width: `1600–1920px`, aspect around `16:9` or `2:1`).
   - Compress them to `.webp` or `.jpg` (ideally under ~300 KB each) for fast loading.
2. **Save them in the `images/` folder:**
   - `images/before.webp` (or `before.jpg`)
   - `images/after.webp` (or `after.jpg`)
3. **Uncomment the two `<img>` tags in `index.html`:**
   Find `<div class="ba-slider" id="ba-slider">` in `index.html` and remove the HTML comment markers (`<!--` and `-->`) around both `<img>` tags:

   ```html
   <!-- Layer 1 (bottom): AFTER -->
   <div class="ba-layer ba-after" id="ba-after">
     <img src="images/after.webp" alt="Completed interior design after transformation" loading="lazy" decoding="async" draggable="false">
   </div>

   <!-- Layer 2 (top): BEFORE (clipped horizontally from the right) -->
   <div class="ba-layer ba-before" id="ba-before">
     <img src="images/before.webp" alt="Space before renovation and interior design" loading="lazy" decoding="async" draggable="false">
   </div>
   ```

4. **If you used `.jpg` or different filenames**, update the `src="images/..."` paths above to match your exact filenames.
5. **Save and refresh** — the images automatically cover the full slider width/height (`object-fit: cover`) and sit above the placeholder gradients, while the drag handle, divider line, `BEFORE` / `AFTER` badges, and auto-demo animation continue working automatically.

*Tip: If an important part of the room sits slightly high or low in the photo, adjust `object-position: center;` on `.ba-layer img` in `css/style.css` (for example, `center 60%`).*

---

## 5. How to Update Contact Information & WhatsApp Number

All contact information lives in **one place** at the top of `js/main.js` inside `SITE_CONFIG`:

```javascript
const SITE_CONFIG = {
  studioName: 'Above The Slab',
  location: 'Ahmedabad, Gujarat, India',
  phoneDisplay: '+91 98XXX XXXXX',
  phoneHref: '+919800000000',
  email: 'studio@abovetheslab.com',
  instagramUrl: 'https://instagram.com/abovetheslab',

  // Digits ONLY with country code (no '+', spaces, or dashes)
  whatsappNumber: '919800000000',
  whatsappDefaultMessage:
    'Hello Above The Slab, I would like to discuss an architecture / interior design project.'
};
```

Updating `whatsappNumber` automatically updates:
- The floating WhatsApp button at the bottom-right corner
- The Contact section WhatsApp button
- The mobile menu WhatsApp link
- The footer WhatsApp link
- The enquiry form redirect (`https://wa.me/91XXXXXXXXXX?text=...`)

To edit the **Services** titles or descriptions, update the four `<article class="service-item">` blocks directly in `index.html`.

To update **SEO / social sharing URLs**, replace `images/og-cover.jpg` with an absolute URL once your custom domain is live (e.g., `https://abovetheslab.com/images/og-cover.jpg`).

---

## 6. How to Deploy on Netlify or Vercel

Because this is a pure static site with no build step, deployment takes less than 2 minutes.

### Option A: Deploy on Netlify
1. Push this folder to a GitHub repository — **or** simply drag and drop the entire project folder onto [app.netlify.com/drop](https://app.netlify.com/drop).
2. If deploying from GitHub:
   - Click **Add new site → Import an existing project**.
   - Leave **Build command** blank.
   - Set **Publish directory** to `.` (or leave blank).
   - Click **Deploy site**.

### Option B: Deploy on Vercel
1. Push this folder to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Choose **Framework Preset: Other**.
4. Leave **Build Command** empty and **Output Directory** as `.`.
5. Click **Deploy**.

---

## 7. How to Connect a Custom Domain

### On Netlify
1. Go to **Site configuration → Domain management → Add a domain**.
2. Enter your domain (e.g., `abovetheslab.com`).
3. Add the DNS records Netlify shows (`A` record pointing to Netlify's load balancer IP and `CNAME` record for `www`) at your domain registrar (GoDaddy, Namecheap, Cloudflare, etc.).
4. HTTPS/SSL is provisioned automatically once DNS propagates.

### On Vercel
1. Go to **Project Settings → Domains**.
2. Enter your custom domain and click **Add**.
3. Copy the provided `A` record (`76.76.21.21` or whatever Vercel specifies) and `CNAME` record (`www`) into your domain registrar's DNS settings.
4. Wait for verification — SSL is issued automatically.

---

## Pre-Launch Checklist

- [ ] Replace `SITE_CONFIG` placeholder phone, email, Instagram, and WhatsApp number in `js/main.js`.
- [ ] Replace placeholder photos inside `images/` and `images/projects/` with actual studio photography.
- [ ] Remove the placeholder photo disclaimer lines in `index.html`.
- [ ] Replace `images/logo.png` if you have a high-resolution vector SVG logo.
- [ ] Test the WhatsApp form on a real mobile phone after updating `whatsappNumber`.
- [ ] Update Open Graph image URL to your live domain HTTPS URL and verify social previews.
