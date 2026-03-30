# Team PROTO — Official Website
**F1 in Schools National Qualifiers 2026 | JNS GIFT City, Gujarat**

---

## Project Structure

```
team-proto-website/
├── index.html              ← Main HTML (single page)
├── css/
│   └── styles.css          ← All styles, variables, animations, responsive
├── js/
│   └── main.js             ← Scroll reveal, counters, nav, hamburger
├── assets/
│   ├── images/             ← Add car photos, team photos, sponsor logos here
│   └── fonts/              ← Local font files if needed (currently using Google Fonts)
└── README.md
```

---

## Tech Stack

- **Vanilla HTML/CSS/JS** — zero dependencies, zero build step
- **Fonts**: Bebas Neue (headings), DM Sans (body), Space Mono (code/specs) via Google Fonts
- **Color Palette**:
  - Deep Purple: `#4B0082`
  - Violet:      `#7C3AED`
  - Bright:      `#8B5CF6`
  - Light:       `#A78BFA`
  - Black:       `#030305`

---

## Deploy in 60 Seconds (Netlify Drop)

1. Zip the entire `team-proto-website/` folder
2. Go to [netlify.com/drop](https://netlify.com/drop)
3. Drag and drop the zip
4. Live URL generated instantly — free, no account needed

---

## Things To Add / Customize

### 1. Car Photos
Drop images into `assets/images/` and add them to `index.html`:

```html
<!-- Example: Add car image to V37 section -->
<div class="v37-car-image">
  <img src="assets/images/v37-car.jpg" alt="F1 Proto V37" loading="lazy"/>
</div>
```

### 2. Team Photos
Replace the letter avatars with actual photos:

```html
<!-- Replace .member-avatar div with: -->
<img class="member-avatar" src="assets/images/shaan.jpg" alt="Shaan Lashkari" style="object-fit:cover"/>
```

### 3. Sponsor Logos
Add real logos to the partner cards:

```html
<div class="card partner-card">
  <img src="assets/images/varologic-logo.svg" alt="Varologic" style="height:40px;margin:0 auto 16px;filter:brightness(0) invert(1)"/>
  <div class="partner-type">Technical Partner</div>
</div>
```

### 4. Instagram Feed
The `@proto.motors` handle links to instagram.com/proto.motors — update if the handle changes.

### 5. Budget Tiers
Edit tier prices in `index.html` under `#sponsor-tiers` section.

---

## Contact
- **Email**: proto.motors11@gmail.com
- **Phone**: +91-6354609194
- **Instagram**: @proto.motors
- **Lead Engineer**: Shaan Lashkari

---

## Claude Code Next Steps

Suggested improvements to work on with Claude Code:

1. **Add a lightbox gallery** — car photos, CFD screenshots, sprint session photos
2. **Add a QR code** — generate a QR pointing to the live URL for the pit display
3. **Add OG image** — `assets/images/og-image.jpg` for social sharing previews
4. **Custom domain** — connect `teamproto.in` or similar via Netlify
5. **Analytics** — add Plausible or simple GA4 snippet
6. **PDF download** — link the portfolio PDFs as downloadable assets
