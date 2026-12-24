# FitBegin – Modern Fitness Studio (React)

A clean, beginner-friendly **React.js + Vite** homepage matching the **FitBegin** design from the provided `home-demo.png` reference.

## Easy Folder Structure

```
Jayam_project/
├── index.html
├── package.json
├── public/images/         # All homepage images stored locally
└── src/
    ├── main.jsx           # App entry point
    ├── App.jsx            # Stacks all page sections in order
    ├── data.js            # All text, stats, cards, trainers, blog & links
    ├── style.css          # Simple, commented CSS + responsive layout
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

> **Easy to customize:** Open `src/data.js` to change any title, description, trainer name, testimonial, or image without touching component code.

## Commands

```bash
# Install packages
npm install

# Run locally
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Tech Used

- React 18
- Vite 6
- Plain CSS3 (Grid, Flexbox, responsive media queries)
- Lucide React icons
- Google Fonts (`Space Grotesk` & `Plus Jakarta Sans`)
