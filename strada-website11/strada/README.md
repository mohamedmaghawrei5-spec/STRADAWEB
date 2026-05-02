# STRADA — Official Website

Premium creative house website for STRADA, New Cairo, Egypt.

Built with **Next.js 14**, **TypeScript**, **Tailwind CSS**.

---

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home — Hero, pillars, manifesto, sponsors, CTA |
| `/production` | Production Studio & Cyclorama |
| `/music` | Music Studio, DJ Room |
| `/content` | Content, Podcast, Beyond The Pitch |
| `/contact` | Booking form + contact info |

---

## Customization

### 1. WhatsApp Number
Find and replace `201000000000` with your actual WhatsApp number (international format, no `+`):

Files to update:
- `components/Navbar.tsx`
- `components/Footer.tsx`
- `app/page.tsx`
- `app/production/page.tsx`
- `app/music/page.tsx`
- `app/content/page.tsx`
- `app/contact/page.tsx`

### 2. Instagram Handle
Replace `stradahouse` with your actual handle in:
- `components/Footer.tsx`
- `app/page.tsx`
- `app/contact/page.tsx`

### 3. Email
Replace `hello@stradahouse.com` in:
- `components/Footer.tsx`
- `app/contact/page.tsx`

### 4. Domain
Update `metadataBase` in `app/layout.tsx`:
```tsx
metadataBase: new URL('https://yourdomain.com'),
```

### 5. OG Image
Add your Open Graph image at `public/og-image.jpg` (1200×630px recommended).

### 6. Favicon
Replace `public/favicon.ico` with your brand favicon.

---

## Deployment on Vercel

### Option A — Vercel CLI

```bash
npm install -g vercel
vercel
```

Follow the prompts. Vercel auto-detects Next.js.

### Option B — GitHub + Vercel Dashboard

1. Push repo to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your GitHub repo
4. Framework: **Next.js** (auto-detected)
5. Click **Deploy**

### Environment Variables (if needed)
No environment variables required for the base setup.

---

## Build for Production

```bash
npm run build
npm start
```

---

## Tech Stack

- **Next.js 14** — App Router
- **TypeScript** — Full type safety
- **Tailwind CSS** — Utility-first styling
- **Google Fonts** — Cormorant Garamond + Barlow Condensed
- **Vercel** — Recommended deployment

---

## Brand Guidelines

| Token | Value |
|-------|-------|
| Strada Red | `#DA0600` |
| Background | `#0A0A0A` |
| Dark Surface | `#111111` |
| Muted Border | `#3A3A3A` |
| Body Text | `#C8C8C8` |
| White | `#F5F5F5` |
| Display Font | Cormorant Garamond |
| UI Font | Barlow Condensed |
| Body Font | Barlow |

---

© STRADA — New Cairo, Egypt
