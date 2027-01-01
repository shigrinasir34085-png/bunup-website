# BUNUP — Flame & Pour House Website

An interactive, WebGL-powered restaurant showcase for **Bunup** (*"Stack It. Flame It. Bunup."*) built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, **GSAP**, and a custom **WebGL liquid-satin shader**.

## Features

- **Multi-Category Interactive Hero Stage** — Switch seamlessly across **7 Signature Drinks**, **3 Flagship Flame Burgers**, and **2 Pitmaster Steaks** with keyboard arrows, vertical thumbnails, or category pills (`All`, `Drinks`, `Burgers`, `Steaks`).
- **GPU WebGL Liquid-Satin Backdrop** — Custom GLSL domain-warped satin waves, mouse-reactive tilt, swaying overhead light beam, centerpiece glow, and base ripples capped at 30fps for smooth performance.
- **Dual-Mode Splash & Ember Transitions** — Full-screen HTML5 Canvas liquid splash wipes for drinks and glowing smoky ember wipes for burgers & steaks.
- **Cinematic Session Intro** — Plays once per browser session with a **Skip Intro** control.
- **Full Craft Menu + Customizer & Order Bag** — All 14 fast food items, 2 steaks, 7 drinks, and the official 3-column menu card viewer.
- **The Bunup House Architectural Gallery** — Interactive showcase of the flagship exterior, rooftop terrace, open kitchen, drive-through lane, and aerial view.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deploying via GitHub

1. Create a new repository on GitHub (e.g. `bunup-website`).
2. Push this project:
   ```bash
   git remote add origin https://github.com/<your-username>/bunup-website.git
   git branch -M main
   git push -u origin main
   ```
3. Import the repository on **Vercel** or **Netlify** for automatic deployments on every push.
