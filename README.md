# ISCON PANIPURI website

Single-page brand and franchise website. React 18, Vite, TypeScript, Tailwind CSS v4, Framer Motion, Lucide icons. Forms save to Google Sheets through Google Apps Script. Locations show on Google Maps.

```
src/data/content.ts      All site content: brand, menu, cart models, locations, reviews, franchise, FAQ
src/components/          One file per section (Nav, Hero, About+Hygiene, Menu, Carts, Franchise, Locations,
                         Reviews, Contact+Instagram, Faq, Footer), the Forms engine, Art (logo + illustrations)
src/lib.ts               WhatsApp links, form submit, validators
apps-script/Code.gs      Google Sheets backend
apps-script/test.mjs     Backend self-check (node apps-script/test.mjs)
public/                  Logo files, favicon, OG image, privacy and terms pages
```

## 1. Install and run locally

Requires Node 18 or newer.

```bash
npm install
cp .env.example .env      # then fill in the values (see below)
npm run dev               # http://localhost:5173
npm run build             # production build in dist/
npm run preview           # serve dist/ locally on http://localhost:4173
```

### Environment variables (`.env`)

| Variable | Required | What it is |
|---|---|---|
| `VITE_SITE_URL` | Yes, for production | Your live domain, no trailing slash, e.g. `https://www.isconpanipuri.com`. Used for canonical, Open Graph, sitemap and robots. |
| `VITE_SHEETS_ENDPOINT` | Yes, for forms | The Apps Script Web App URL ending in `/exec` (section 3). Until set, forms show "message us on WhatsApp". |
| `VITE_GOOGLE_MAPS_API_KEY` | Optional | Google Maps JavaScript API key (section 4). Without it, locations show as a list with "Get directions" links. |

All three are public by design: they ship in the browser bundle. None of them is a secret. Never put a service-account key or private credential in this file.

## 2. Editing content

Everything lives in [src/data/content.ts](src/data/content.ts). Every list record has `active` (show or hide) and `order` (sort order).

- **Add a cart model** (e.g. Vada Pav / Dabeli / Puff Kart): copy the `MODEL 01` block in `cartModels`, change the fields, set `active: true`. The card, detail modal, franchise-form dropdown, footer and WhatsApp buttons all update automatically. Put photos in `public/images/carts/` and list them in `images` (WebP recommended, about 1600 px wide).
- **Menu items**: edit `menu`. `price: null` shows "Price at the cart". Set `available: false` to grey an item out.
- **Locations**: add **verified** outlets to `locations`. To get coordinates, right-click the exact spot in Google Maps; the first line of the menu is `lat, lng`. When the first location is added, the map, filters, contact list and `FoodEstablishment` structured data switch on by themselves.
- **Reviews (approval workflow)**: customer feedback arrives in the `Customer_Feedback` sheet as `PENDING`. Review it, set the status to `APPROVED`, and if the customer ticked publishing consent, copy it into `reviews` with `approved: true`. Only approved reviews are ever displayed. Add a `photo` only with the customer's written permission.
- **Franchise terms**: fill `franchise.terms` (cart price, product supply rates, starting investment, agreement term). Each `null` shows a clear "Shared on enquiry" placeholder. Budget and timeline dropdown options are in the same object.
- **Contact and social**: set `contact.email`, `social.instagram` and `social.instagramHandle`. Each is hidden until set.
- **WhatsApp messages**: `waMessages`. The number is `WHATSAPP_NUMBER`.

### Moving content to a CMS later

Components only read the exports of `content.ts`. To move to a CMS (Sanity, Strapi, Directus, or a secure admin backend), fetch records of the same shape and export them from that file, or load them in `App.tsx` and pass them down. Don't use the public enquiry spreadsheet as the content database: anyone with the endpoint can write to it.

## 3. Google Sheets integration

### 3.1 Create the spreadsheet
1. Go to [sheets.google.com](https://sheets.google.com) with the business Google account and create a blank spreadsheet named **ISCON PANIPURI Enquiries**.

### 3.2 Worksheets
2. You don't need to create the worksheets by hand. The script creates **Franchise_Enquiries**, **General_Enquiries**, **Location_Partners** and **Customer_Feedback**, each with headers, a frozen bold header row, filters, text formatting (keeps leading `+91` and zeros), wide text columns and a status dropdown.

### 3.3 Add the Apps Script
3. In the spreadsheet, open **Extensions > Apps Script**.
4. Delete the sample code, paste the full contents of [apps-script/Code.gs](apps-script/Code.gs) and save.
5. Choose the `setup` function in the toolbar and click **Run**. Approve the permissions prompt (see 3.5). The four worksheets appear.

### 3.4 Deploy as a Web App
6. Click **Deploy > New deployment**, then the gear icon, then **Web app**.
7. Set **Execute as: Me** and **Who has access: Anyone**. "Anyone" is required so website visitors can submit without a Google login. They can only send form data. They can't read the sheet.
8. Click **Deploy** and copy the **Web app URL** (ends in `/exec`).

### 3.5 Permissions
- The script asks for access to the spreadsheet (to write rows), and to send email if you enable alerts. If you see "Google hasn't verified this app", click **Advanced > Go to project (unsafe)**. It is your own script.
- The sheet itself stays private. Share it only with staff who manage enquiries.
- Optional email alerts: in Apps Script open **Project Settings > Script properties** and add `NOTIFY_EMAIL` with the address to notify.

### 3.6 Connect the website
9. Put the URL in `.env` as `VITE_SHEETS_ENDPOINT=https://script.google.com/macros/s/.../exec` and rebuild (`npm run build`). On Vercel or Netlify, add it as an environment variable in the dashboard.
10. Open the `/exec` URL in a browser. It should show `{"ok":true,"service":"ISCON PANIPURI forms"}`.

> After editing `Code.gs`, use **Deploy > Manage deployments > Edit > Version: New version > Deploy**. That keeps the same URL. A *new* deployment creates a new URL.

### 3.7 Test all four forms
Submit each form on the live site (wait a few seconds before submitting, because submissions faster than 3 seconds are treated as bots):
1. Franchise: the **Franchise** section, or the Contact section's "Franchise enquiry" tab, writes to `Franchise_Enquiries`.
2. General business enquiry: the Contact section writes to `General_Enquiries`.
3. Location / commercial partnership: the Contact section writes to `Location_Partners`.
4. Customer feedback: the **Reviews** section writes to `Customer_Feedback`.

Each should show "Thank you for connecting with ISCON PANIPURI. Our team will contact you soon." along with a reference such as `FR-20261206-0001`. Submitting identical content again within 10 minutes is rejected as a duplicate.

### 3.8 Managing enquiries
- Use the filter arrows on the header row to filter by status, city, state or cart model.
- Change **Status** with the dropdown: NEW, CONTACTED, IN DISCUSSION, CONVERTED, CLOSED (feedback: PENDING, APPROVED, REJECTED). Add notes in **Admin Remarks**.
- Don't rename the worksheets or reorder the columns. The script writes by position.

### What the backend does
Server-side validation (required fields, Indian mobile, email, PIN, 1–5 rating, consent), a honeypot field, a minimum fill time, a per-mobile hourly limit, duplicate detection (identical content within 10 minutes), retry safety (the same request ID returns the same reference), a script lock for concurrent submissions, IDs like `FR-YYYYMMDD-0001` per form per day, Asia/Kolkata dates (`yyyy-MM-dd`, `HH:mm:ss`), default status NEW or PENDING, protection against spreadsheet formula injection, and JSON error messages the site shows to the visitor.

The browser sends `Content-Type: text/plain`. That is deliberate: Apps Script cannot answer CORS preflight requests, and plain-text JSON avoids them.

Run `node apps-script/test.mjs` to check the backend logic locally against mocked Google services.

## 4. Google Maps

1. In [Google Cloud Console](https://console.cloud.google.com/), create a project, enable billing (Maps has a monthly free tier), and enable the **Maps JavaScript API**.
2. Under **APIs & Services > Credentials**, create an API key. Restrict it: **Application restriction: Websites**, adding `https://yourdomain.com/*` and `https://www.yourdomain.com/*` (plus `http://localhost:5173/*` for development). **API restriction: Maps JavaScript API** only.
3. Set `VITE_GOOGLE_MAPS_API_KEY` in `.env` and rebuild.
4. Add verified locations to `content.ts`. The map loads only when it scrolls into view and only when at least one location exists. Clicking a marker shows the name, address, hours, Get directions and WhatsApp.

## 5. Deployment

The build output is a static site in `dist/`. Any static host works.

- **Vercel**: import the repo, framework *Vite*, build `npm run build`, output `dist`, and add the three env vars.
- **Netlify**: build `npm run build`, publish `dist`, and add the env vars under Site settings.
- **cPanel or other shared hosting**: run `npm run build` locally with a production `.env`, then upload the *contents* of `dist/` to `public_html`.

After going live:
- Submit `https://yourdomain/sitemap.xml` in [Google Search Console](https://search.google.com/search-console).
- Create a **Google Business Profile** for each physical cart. It matters more for local search than anything on the site.
- Check the share preview with a link-preview tool (it uses `public/og-image.png`).

## 6. SEO notes

- Title, description, canonical, Open Graph and Twitter tags are in [index.html](index.html). `%VITE_SITE_URL%` is filled at build time.
- `robots.txt` and `sitemap.xml` are generated at build time from `VITE_SITE_URL` (see [vite.config.ts](vite.config.ts)).
- Structured data: an `Organization` schema is always present. `FoodEstablishment` is added for each verified active location. No `FAQPage` schema, because Google restricts FAQ rich results to authoritative government and health sites, so it would have no effect. No `Product` or `Review` schema, because there are no real prices or reviews yet. Add them when real data exists.
- Real photos will help both SEO and conversion. Save them as WebP or AVIF with descriptive file names and keep alt text specific.

## 7. Brand assets

All logo files are in `public/brand/`. Open `/brand/` on the site (or `public/brand/index.html` locally) to see every variant. Text in every SVG is converted to outlines, so the files print correctly on signage, stickers and the cart without any fonts installed.

| File | Use |
|---|---|
| `iscon-logo-badge.svg`, `iscon-logo-badge-1024.png` | Primary round emblem: the cart's front disc and canopy medallion, packaging, stickers |
| `iscon-logo-horizontal.svg` / `-light.svg` | Website, letterheads, light / dark backgrounds |
| `iscon-logo-stacked.svg` / `-light.svg` | Square spaces, menu boards |
| `iscon-icon.svg`, `iscon-icon-512.png` | Icon: WhatsApp and Instagram profile picture, favicon |
| `iscon-logo-horizontal-mono-dark.svg` / `-mono-white.svg`, `iscon-icon-mono-dark.svg` / `-mono-white.svg` | One colour: stamps, engraving, over photos |

Also `public/favicon.svg`, `public/apple-touch-icon.png` and `public/og-image.png` (share preview).

- Colours: forest `#0E3B2C`, deep forest `#082A1F`, saffron `#F2951B`, dark saffron `#C96F00`, ivory `#FBF5E9`, leaf `#2F7A4F`, pani mint `#9BD3B4`, charcoal `#1E2420`.
- Lettering: Bricolage Grotesque ExtraBold (ISCON), Kaushan Script (Panipuri). Site body text uses Figtree.
- The MODEL 01 spec sheet is at `public/images/carts/kart-01-spec-sheet.jpg` and is shown in the cart detail view.

### Loading states
- **Page load**: a branded splash (the icon with a saffron ring) shows until fonts are ready, at most 1.5 s.
- **Images**: every photo uses the `Img` component in `src/components/Ui.tsx`. It lazy-loads, shows a shimmer while loading, fades in, and shows a neutral placeholder if a file is missing (cart photos fall back to the illustration).
- **Map and forms**: a branded spinner with "Loading map…" or "Sending…".
- With "reduce motion" on, the shimmer and fades are turned off.

## 8. Testing checklist

Already verified during development:
- [x] TypeScript and production build pass with no errors
- [x] Backend logic: `node apps-script/test.mjs` (validation, honeypot, timing, duplicates, retries, IDs, formula injection)
- [x] Franchise form end-to-end against a mock endpoint: required-field errors, mobile and email errors, plain-text POST payload, success message with reference ID
- [x] No horizontal overflow at 375 px; desktop layout reviewed at 1440 px

Do before launch:
- [ ] Set `VITE_SITE_URL`, `VITE_SHEETS_ENDPOINT` and (optionally) `VITE_GOOGLE_MAPS_API_KEY`
- [ ] Submit all four forms on the live domain and confirm rows in each worksheet
- [ ] WhatsApp links open the chat with the prefilled message, on a phone and on desktop (WhatsApp Web)
- [ ] Every nav link, the mobile menu (open, links, Escape to close), the cart detail modal (Escape, close button, enquire), FAQ accordion, menu filters
- [ ] Responsive pass at 320, 360, 375, 390, 430, 768, 1024, 1280 and 1440 px, plus browser zoom at 200%
- [ ] Keyboard-only pass: Tab through the page, focus ring visible, skip link works
- [ ] With "reduce motion" on in the OS, animations are minimal
- [ ] Lighthouse (Chrome DevTools) on the live URL: performance, accessibility, best practices, SEO
- [ ] Console and network tabs are free of errors
- [ ] Legal review of `public/privacy.html` and `public/terms.html` (currently template text)
- [ ] Once there are real outlets: add locations, check map markers and info windows, and validate structured data with Google's Rich Results Test
