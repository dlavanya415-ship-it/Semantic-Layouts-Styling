# Kestrel Roasters — Specialty Coffee Landing Page

A responsive Level 1 landing page for **Kestrel Roasters**, a small-batch Nordic-style specialty coffee roaster in Portland, Oregon. Built with semantic HTML5, CSS custom properties, Flexbox, CSS Grid (`auto-fit` + `minmax()`), fluid typography with `clamp()`, and accessible keyboard navigation.

## Features

- **Semantic HTML5 Landmarks & Keyboard Skip Link**
  - Uses `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<figure>`, `<blockquote>`, and `<footer>` landmarks.
  - Includes a `.skip-link` (`Skip to main content`) that becomes visible on keyboard focus (`Tab`) and moves focus directly to `#main-content`.
- **CSS Flexbox & CSS Grid Architecture**
  - **Flexbox** handles one-dimensional alignment in the top navigation bar (`.flex-navbar`), navigation link list (`.flex-nav-links`), hero action buttons (`.flex-button-group`), interactive tasting flight CTA bar (`.flex-cta-bar`), and footer (`.flex-footer`).
  - **CSS Grid** handles responsive multi-column layouts using `repeat(auto-fit, minmax(min(100%, ...), 1fr))` for the 4-column benchmark strip (`.grid-metrics`), seasonal harvest cards (`.grid-origins`), craft showcase (`.grid-craft`), and numbered pillars (`.grid-pillars`).
- **Fluid Typography & Design Tokens**
  - Custom CSS variables (`:root`) define colors, font stacks (`Fraunces`, `Plus Jakarta Sans`, `IBM Plex Mono`), spacing, border radii, and a `clamp()` type scale (`--text-hero`, `--text-h2`, `--text-h3`, `--text-lead`, `--text-body`, `--text-small`).
  - Readable prose measure enforced with `max-width: 65ch` (`.prose-measure`).
- **Accessibility & Interactive Controls**
  - Visible `:focus-visible` outlines across all links, buttons, and form inputs, plus `prefers-reduced-motion` support.
  - Interactive processing-method filter tabs (`All Lots`, `Washed`, `Natural`, `Honey`), live custom tasting flight selector, mobile navigation drawer, and client-side validated sample/wholesale request form.

## Project Structure

```text
├── index.html                    # Document head, meta tags, Google Fonts
├── metadata.json                 # Applet metadata
├── package.json                  # Dependencies and npm scripts
├── README.md                     # Project documentation
└── src/
    ├── App.tsx                   # Semantic landing page layout and interactive state
    ├── index.css                 # Custom CSS variables, clamp() typography, Flexbox/Grid rules
    ├── main.tsx                  # React root entry point
    ├── assets/images/            # Generated roastery & origin product photography
    ├── components/
    │   └── ResilientImage.tsx    # Image component with fallback surface
    └── data/
        └── roasteryData.ts       # Harvest lots, metrics, craft pillars, and testimonial
```

## Running Locally

### Prerequisites

- **Node.js** 18+ (LTS recommended)
- **npm** 9+

### Steps

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Start the development server (runs on port 3000):**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Type-check and create a production build:**

   ```bash
   npm run lint
   npm run build
   ```

4. **Preview the production build locally:**

   ```bash
   npm run preview
   ```

## Pushing to GitHub

1. **Initialize a Git repository (if not already initialized):**

   ```bash
   git init
   ```

2. **Stage and commit all project files:**

   ```bash
   git add .
   git commit -m "feat: build Kestrel Roasters responsive landing page"
   ```

3. **Create a new empty repository on GitHub** (do not initialize it with a README or `.gitignore` on GitHub so there are no merge conflicts).

4. **Connect your local repository to GitHub and push:**

   ```bash
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo-name>.git
   git push -u origin main
   ```

Replace `<your-username>` and `<your-repo-name>` with your GitHub handle and repository name.
