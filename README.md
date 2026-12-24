# FitBegin – Modern Fitness Studio (React)

A clean, responsive, beginner-friendly **React.js + Vite** homepage built for the **FitBegin** fitness design reference (`home-demo.png`).

## Project Overview

This project recreates the full FitBegin landing page with simple, well-organized React components and plain CSS across desktop, tablet, and mobile screens:

1. **Navbar** — Dark sticky navigation bar with brand logo, section links (`Home`, `About`, `Blog`, `Services`, `Trainers`), mobile menu toggle, and `BESPOKE CALL` button that opens a booking modal.
2. **Hero Section** — Soft gradient banner with faint outline typography (`FITNESS` / `HEALTH`), display headline, `500+ MEMBERS | 50+ TRAINERS` stats, and leaping athlete visual.
3. **Top Facilities** — 6 white rounded cards (`1 - 1 Trainer`, `Nutrition Plan`, `Exclusive Instruments`, `Shower Facility`, `Personal Locker`, `Fitness Community`) with pastel icon badges and subtle watermark icons.
4. **About Company** — Lavender card with decorative shapes, `Growth` & `Results` highlight cards, `Learn More` button, and overlapping gym workout image.
5. **Services** — 4 pastel curved cards (`Personal Training`, `Assessments`, `Group Fitness Classes`, `Nutrition Coaching`) with arrow action buttons.
6. **Premium Fitness Experience** — Dark navy-glow feature card with a pink-framed 2×2 photo collage and floating `Modern Equipment` / `24/7 Expert Support` badges.
7. **Our Trainers** — 2×2 arched-top portrait cards (`Alex Carter`, `Iron Zen`, `FlexFuel`, `Andy Joy`) with translucent purple info overlays.
8. **Testimonials** — 3 pastel gradient cards (`Celia Almeda`, `Caleb Hart`, `Harper Quinn`) with circular avatars, quotes, and 5-star ratings.
9. **Blog Grid** — Bento-style layout featuring a full-width main post, lime running card, sky-blue sports card, dark photo card, and interactive purple category filter tags.
10. **Footer & Call Modal** — Dark violet-glow footer with live class status pill, working newsletter signup confirmation, and interactive bespoke-call popup form.

## Easy Folder Structure

```text
Jayam_project/
├── index.html
├── package.json
├── vite.config.js
├── public/images/         # All 20 local homepage images
└── src/
    ├── main.jsx           # App entry point
    ├── App.jsx            # Stacks all page sections in order
    ├── data.js            # All text, stats, cards, trainers, blog & links
    ├── style.css          # Simple, commented CSS + responsive rules
    └── components/
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── Facilities.jsx
        ├── About.jsx
        ├── Services.jsx
        ├── Experience.jsx
        ├── Trainers.jsx
        ├── Testimonials.jsx
        ├── Blog.jsx
        ├── Footer.jsx
        └── CallModal.jsx
```

> **Easy to edit:** Update `src/data.js` to change headings, descriptions, trainers, testimonials, services, blog tags, or footer links without touching component code.

## Technology Used

- **React 18** (`react`, `react-dom`)
- **Vite 6** (dev server and production bundler)
- **CSS3** (custom properties, Flexbox, Grid, responsive media queries)
- **Lucide React** (clean SVG icons)
- **Google Fonts** (`Space Grotesk` & `Plus Jakarta Sans`)

## Installation Instructions

1. Clone the repository:
   ```bash
   git clone <YOUR_REPOSITORY_URL>
   cd Jayam_project
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

## Development Command

Start the local Vite development server:

```bash
npm run dev
```

Open the URL printed in your terminal (usually `http://localhost:5173`).

## Build Command

Build the optimized production bundle into `dist/`:

```bash
npm run build
```

Preview the built production app locally:

```bash
npm run preview
```

## Deployment Instructions

### Vercel
1. Push this repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Confirm Framework Preset is **Vite** (`Build Command: npm run build`, `Output Directory: dist`).
4. Click **Deploy**.

### Netlify
1. Push this repository to GitHub.
2. Go to [app.netlify.com](https://app.netlify.com) and import the repository.
3. Set Build Command to `npm run build` and Publish Directory to `dist`.
4. Click **Deploy Site**.

## Dependencies

| Package | Version | Purpose |
| --- | --- | --- |
| `react` | `^18.3.1` | Core UI library |
| `react-dom` | `^18.3.1` | DOM rendering for React |
| `lucide-react` | `^0.468.0` | UI icon components |
| `@vitejs/plugin-react` | `^4.3.4` | Vite JSX & Fast Refresh plugin *(dev)* |
| `vite` | `^6.0.3` | Dev server & production bundler *(dev)* |

## Assumptions

- This project is implemented strictly in **React.js (Vite)** as requested.
- All 20 images are stored locally inside `public/images/` so the website loads reliably with zero broken external image links.
- Minor spelling/grammar errors present in the static design reference were cleaned up for readability.
- Interactive forms (the `BESPOKE CALL` modal and footer newsletter signup) operate with client-side React state rather than a live backend API.
- Navigation links smoothly scroll to their matching sections on the single-page homepage.

## Known Limitations

- The newsletter and bespoke-call forms display inline confirmation messages locally and do not send emails or save data to a database.
- Blog category tags filter visually on the category card without routing to separate article detail pages.
- Footer social icons (`IG`, `in`, `Bē`) and legal links (`Privacy Policy`, `Terms & Conditions`) are placeholder anchors (`#home`) since no external URLs were provided.
