# 🏗️ American Paving — Next.js + Tailwind CSS Rebuild Agent

> **Role:** Junior Frontend Developer  
> **Stack:** Next.js 14 (App Router) + Tailwind CSS v3  
> **Reference Sites:**  
> - Original: https://americanpavingnc.com/  
> - Design Inspiration: https://www.samara.com/

---

## 📋 Project Overview

Rebuild the American Paving website from scratch using Next.js and Tailwind CSS, drawing **layout and design inspiration from Samara.com** (clean, minimal, editorial aesthetic with large hero sections, generous whitespace, and smooth UX) while keeping the **original American Paving brand colors, logo, and content**.

---

## 🎨 Brand Colors (from americanpavingnc.com)

Use these in your `tailwind.config.js` as custom colors:

```js
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        brand: {
          red:        '#C0392B', // Primary CTA / accent
          darkred:    '#922B21', // Hover state for red
          black:      '#1A1A1A', // Primary text / nav background
          gray:       '#4A4A4A', // Body text
          lightgray:  '#F5F5F5', // Section backgrounds
          white:      '#FFFFFF', // Default background
          gold:       '#D4A017', // Optional accent (star ratings)
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],      // Body text
        heading: ['Montserrat', 'sans-serif'], // Headings (similar weight to Samara)
      },
    },
  },
}
```

---

## 📁 Project File Structure

```
american-paving/
├── public/
│   ├── favicon.ico                  ← Tab icon (use logo PNG converted to .ico)
│   ├── logo.png                     ← Main logo from americanpavingnc.com
│   ├── logo-white.png               ← White version for dark backgrounds
│   └── images/
│       ├── hero-bg.jpg
│       ├── driveway-1.jpg
│       ├── driveway-2.jpg
│       └── truck.jpg
│
├── app/
│   ├── layout.tsx                   ← Root layout (includes Nav + Footer)
│   ├── page.tsx                     ← Home page
│   ├── about-us/
│   │   └── page.tsx
│   ├── our-services/
│   │   ├── page.tsx                 ← Services overview
│   │   ├── asphalt-paving/
│   │   │   └── page.tsx
│   │   ├── sealcoating/
│   │   │   └── page.tsx
│   │   ├── residential-paving/
│   │   │   └── page.tsx
│   │   ├── driveway-repair/
│   │   │   └── page.tsx
│   │   ├── asphalt-patching/
│   │   │   └── page.tsx
│   │   ├── parking-lot-paving/
│   │   │   └── page.tsx
│   │   └── concrete-services/
│   │       └── page.tsx
│   ├── areas-served/
│   │   └── page.tsx
│   ├── gallery/
│   │   └── page.tsx
│   ├── blog/
│   │   └── page.tsx
│   ├── contact/
│   │   └── page.tsx
│   └── get-a-free-estimate/
│       └── page.tsx
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── TopBar.tsx               ← Phone number + CTA bar
│   ├── home/
│   │   ├── HeroSlider.tsx
│   │   ├── WelcomeSection.tsx
│   │   ├── ServicesGrid.tsx
│   │   ├── WhyChooseUs.tsx
│   │   ├── Testimonials.tsx
│   │   └── CTABanner.tsx
│   └── shared/
│       ├── ServiceCard.tsx
│       ├── Button.tsx
│       └── SectionHeader.tsx
│
├── lib/
│   └── data/
│       ├── services.ts               ← All services data
│       └── areas.ts                  ← All areas served data
│
├── tailwind.config.js
├── next.config.js
└── package.json
```

---

## ⚙️ Setup Steps (Run in Order)

### Step 1 — Bootstrap the Project

```bash
npx create-next-app@latest american-paving \
  --typescript \
  --tailwind \
  --eslint \
  --app \
  --src-dir=false \
  --import-alias "@/*"

cd american-paving
```

### Step 2 — Install Additional Dependencies

```bash
npm install framer-motion          # Smooth animations (Samara-style)
npm install @headlessui/react      # Accessible dropdown menus (mobile nav)
npm install swiper                 # Hero image/video slider
npm install react-icons            # Icons for services, checkmarks, etc.
npm install next-seo               # Easy SEO meta tags per page
```

### Step 3 — Google Fonts Setup

In `app/layout.tsx`, import via `next/font`:

```tsx
import { Inter, Montserrat } from 'next/font/google'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-montserrat' })
```

### Step 4 — Favicon / Tab Icon

1. Download logo from: `https://americanpavingnc.com/wp-content/uploads/2023/08/footer-logo.png`
2. Go to **https://favicon.io/favicon-converter/** → upload PNG → download `.ico`
3. Place `favicon.ico` inside `/public/`
4. In `app/layout.tsx` metadata:

```tsx
export const metadata: Metadata = {
  title: 'American Paving | Charlotte NC Paving Contractor',
  description: 'Top-rated paving contractor in Charlotte NC...',
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-icon.png',   // optional
  },
}
```

---

## 🧩 Component Specs

### `Navbar.tsx` — Inspired by Samara's minimal sticky nav

- **Logo:** `<Image src="/logo.png" />` — left-aligned, ~160px wide
- **Links:** Home, About Us, Our Services (dropdown), Areas Served, Gallery, Blog, Contact
- **CTA Button:** `Get A Free Estimate` → red background (`bg-brand-red`)
- **Phone number:** visible on desktop right side
- **Behavior:** Sticky on scroll, white background, subtle shadow on scroll
- **Mobile:** Hamburger → slide-in drawer (use Headless UI `Dialog`)

```tsx
// Logo usage in nav
<Link href="/">
  <Image
    src="/logo.png"
    alt="American Paving Logo"
    width={160}
    height={50}
    priority
  />
</Link>
```

---

### `Footer.tsx`

- **Logo:** Use white version `/logo-white.png` on dark background (`bg-brand-black`)
- **3-column layout:** Company Info | Quick Links | Services
- **Bottom bar:** Copyright + phone number
- **Design:** Clean, dark footer inspired by Samara's minimal footer

```tsx
// Logo in footer
<Image src="/logo-white.png" alt="American Paving" width={140} height={44} />
```

---

### `HeroSlider.tsx` — Big, cinematic like Samara

- Full-viewport height (`h-screen`)
- Background: dark overlay on video/image
- Slides rotate between: Asphalt Paving, Residential Paving, Repairs, Sealcoating
- Large headline + subheadline + 2 CTA buttons
- Use **Swiper.js** with autoplay

```tsx
// Example slide content structure
const slides = [
  {
    title: 'Asphalt Driveway Paving',
    subtitle: "Put Our 60+ Years of Experience to Work for You",
    cta: { label: 'Free Estimate', href: '/get-a-free-estimate' },
  },
  // ... more slides
]
```

---

### `ServicesGrid.tsx`

- 3-column CSS grid on desktop, 1-col on mobile
- Each card: icon + service name + short description + "Learn More" link
- Hover: lift effect + red accent line at top (`border-t-4 border-brand-red`)
- White cards on light gray section background

Services to include:
1. Asphalt Paving
2. Sealcoating
3. Residential Paving
4. Asphalt Driveway Paving
5. Driveway Repair
6. Asphalt Patching
7. Parking Lot Paving
8. Concrete Services

---

### `CTABanner.tsx`

- Full-width red banner (`bg-brand-red`)
- Left: "Ready for a Free Estimate?"
- Right: Phone number + CTA button (white outlined)
- Inspired by Samara's persistent CTA strips

---

## 📐 Design Principles (Samara-Inspired)

| Principle | Implementation |
|-----------|---------------|
| **Generous whitespace** | Use `py-20` to `py-32` for section padding |
| **Large typography** | Hero h1: `text-5xl md:text-7xl font-bold` |
| **Minimal nav** | Transparent on hero, white on scroll |
| **Cinematic imagery** | Full-bleed images with dark overlays |
| **Clean cards** | Flat cards, no heavy shadows — subtle `shadow-sm` |
| **Bold CTAs** | Red fill buttons, pill-shaped: `rounded-full px-8 py-4` |
| **Subtle animations** | Framer Motion fade-in on scroll for sections |

---

## 🗺️ Page Checklist

| Page | Route | Priority |
|------|-------|----------|
| Home | `/` | 🔴 High |
| Free Estimate | `/get-a-free-estimate` | 🔴 High |
| About Us | `/about-us` | 🟡 Medium |
| Services Index | `/our-services` | 🔴 High |
| Each Service (×8) | `/our-services/[slug]` | 🟡 Medium |
| Areas Served | `/areas-served` | 🟡 Medium |
| Gallery | `/gallery` | 🟢 Low |
| Blog | `/blog` | 🟢 Low |
| Contact | `/contact` | 🔴 High |

---

## 🔁 Dynamic Routes (Use `[slug]`)

For services and areas, use dynamic routing to avoid repeating code:

```
app/our-services/[slug]/page.tsx
app/areas-served/[city]/page.tsx
```

Populate from your `lib/data/services.ts` data file.

---

## ✅ SEO Checklist (Per Page)

Use `next-seo` or Next.js native `metadata` export:

```tsx
// app/our-services/asphalt-paving/page.tsx
export const metadata = {
  title: 'Asphalt Paving Charlotte NC | American Paving',
  description: 'Professional asphalt paving in Charlotte NC. Free estimates. Call (704) 771-5109.',
  openGraph: {
    title: 'Asphalt Paving | American Paving',
    images: ['/images/asphalt-paving-og.jpg'],
  },
}
```

---

## 🐛 Common Junior Dev Gotchas

1. **`next/image` requires `width` + `height`** — always add them or use `fill` with a positioned parent
2. **Logo in `<head>` favicon** — must be in `/public/`, not `/app/` or `/src/`
3. **Tailwind purge** — custom colors in `tailwind.config.js` must be in the `theme.extend.colors` object or they won't generate
4. **Swiper CSS** — must import `swiper/css` in the component or global CSS, not just the JS
5. **App Router layouts** — `layout.tsx` wraps all child pages; put `<Navbar>` and `<Footer>` there, not in each `page.tsx`
6. **`'use client'`** — add this directive to any component that uses `useState`, `useEffect`, or browser APIs (e.g., scroll listeners in Navbar)

---

## 🚀 Quick Start Commands

```bash
# Development server
npm run dev

# Production build
npm run build
npm run start

# Lint check
npm run lint
```

---

## 📦 Final `package.json` Dependencies (Expected)

```json
{
  "dependencies": {
    "next": "^14.0.0",
    "react": "^18.0.0",
    "react-dom": "^18.0.0",
    "framer-motion": "^11.0.0",
    "@headlessui/react": "^2.0.0",
    "swiper": "^11.0.0",
    "react-icons": "^5.0.0",
    "next-seo": "^6.0.0"
  },
  "devDependencies": {
    "typescript": "^5.0.0",
    "tailwindcss": "^3.4.0",
    "autoprefixer": "^10.0.0",
    "postcss": "^8.0.0",
    "@types/react": "^18.0.0",
    "@types/node": "^20.0.0"
  }
}
```

---

*Built with ❤️ for American Paving — Charlotte, NC's trusted paving contractor since 1960.*
