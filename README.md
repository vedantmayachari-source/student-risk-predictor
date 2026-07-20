# MindSafe — Critical Thinking Campaign Site

A stunning scroll-driven single-page experience inspired by [sursur.ca](https://sursur.ca/), built with **Vite + React** and ready for **Vercel deployment**.

## 🌟 Features

- **Page Loader** — animated percentage counter on entry
- **Marquee Ticker Bar** — scrolling message at the top
- **Scroll-Snap Navigation** — 8 full-screen sections with smooth snapping
- **Dynamic Background** — color shifts with each section
- **Parallax Clouds** — mouse-driven floating cloud parallax
- **Floating Candy Decorations** — animated gummy bears
- **"NEW" Spinning Badge** — rotating star badge
- **Hero Text Reveal** — staggered word animation on load
- **Product Bottle** — floating hero visual
- **Big Reveal Twist** — product doesn't exist! (critical thinking campaign)
- **Draggable Tips Carousel** — 6 tip cards with prev/next controls and dot navigation
- **Section Nav Dots** — fixed right-side section indicator
- **Magnetic CTA Button** — physics-based hover effect
- **Motion Toggle** — pause/resume all animations
- **Cart Icon** — tracks "free sample" clicks
- **Scroll Progress Bar** — thin line at the top showing scroll position
- **Fully Accessible** — ARIA roles, labels, skip links
- **Responsive** — works on all screen sizes

## 🎨 Design System

| Token | Value |
|-------|-------|
| Primary BG | `#00335f` / `#001a33` |
| Accent (Cyan) | `#8DF4F8` |
| Highlight (Yellow) | `#fff172` |
| Display Font | League Gothic |
| Body Font | Sofia Sans Condensed |
| Mono Font | Space Mono |

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

## ☁️ Deploying to Vercel

### Method 1: Vercel CLI
```bash
npx vercel login
npx vercel --prod
```

### Method 2: GitHub + Vercel Dashboard
1. Push this project to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your GitHub repo
4. Framework: **Vite** (auto-detected)
5. Build Command: `npm run build`
6. Output Directory: `dist`
7. Click **Deploy**

### Method 3: Drag & Drop
1. Run `npm run build`
2. Go to [vercel.com/new](https://vercel.com/new)
3. Drag the `dist/` folder to Vercel

## 📁 Project Structure

```
vedvision/
├── index.html              # Entry HTML with fonts & GSAP
├── vercel.json             # Vercel SPA routing config
├── public/
│   ├── bottle.jpg          # Product bottle image
│   ├── cloud.jpg           # Cloud decoration
│   └── candy.jpg           # Gummy candy decoration
└── src/
    ├── main.jsx            # React entry point
    ├── index.css           # Global styles & design system
    └── MindSafeApp.jsx     # Main app component (all sections)
```
