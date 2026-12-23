# Harini Dasari — Portfolio

Personal portfolio website for **Harini Dasari** (Python & Full-Stack Developer | AI/ML Enthusiast), built with React, TypeScript, Vite, and Tailwind CSS.

- **Live site:** https://harini-portfolio-rose.vercel.app
- **Repository:** https://github.com/Harini17072004/harini-portfolio

## Features

- **Single-page portfolio** with sections: Hero, About, Education, Skills, Projects, Experience, Contributions, Certifications, and Contact.
- **Premium hero (redesigned):** clean recruiter-focused intro (availability, role, summary, CTAs, social/resume links) with a subtle gradient background; desktop floating technology ecosystem showing 6 featured technologies (Python, React, FastAPI, NumPy, Machine Learning fundamentals, REST APIs) as interactive cards around a central HD sphere with canonical project counts, pause/reset controls, keyboard/touch navigation, and reduced-motion/offscreen-safe behavior; mobile lightweight accessible technology grid (no 3D animation). Includes developer statistics (Projects, Technical Skills, Skill-Project Connections, Academic CGPA) derived from canonical portfolio data with reduced-motion-safe count-up.
- **Skill–Project interlinking (canonical):** 18 skills, 10 projects, 31 canonical relationships.
  - Skills section shows skill cards with project counts and URL-based selection.
  - Interactive skill–project network (SVG) + list view fallback with selection, connected counts, details panel, and "View All Related Projects" links.
  - Project cards link mapped technologies to skill filters.
  - Project detail pages show Associated Skills and Related Projects (ranked by shared canonical skills + documented tech overlap).
  - URL-based filter state: `/?skill=python#projects` navigates and filters automatically.
- **Project filtering:** search by title/technology/skill, category/type/skill filters, combined AND filters, live result count, clear filters, URL persistence, browser back/forward support.
- **Project detail pages** (`/projects/:slug`): problem/objective/role/features/tech/architecture/workflow/screenshots, Associated Skills, Related Projects, and evidence-based architecture diagrams for 3 verified projects (Loan Default Prediction, Smart TV Movie Explorer, Vachik VoiceLab) with text equivalents.
- **3D project cards:** subtle pointer tilt/glare on desktop pointers; disabled for coarse/touch pointers and reduced-motion users.
- **Animated filtering and route transitions:** short transitions (Framer Motion) with reduced-motion support and route focus management.
- **Responsive UI** with mobile navigation and keyboard-accessible controls.
- **Accessibility/reduced motion:** skip link, semantic landmarks, focus-visible styles, accessible labels, reduced-motion fallbacks.
- **Contact form with mailto fallback:** validates input and opens the visitor's email app with a pre-filled draft (no backend, no automatic message sending).
- **Public assets:** resume PDF and certificate images served from `public/`.
- **SEO/social basics:** meta tags, Open Graph/Twitter tags, canonical URL, `robots.txt`, and `sitemap.xml`.
- **Vercel SPA rewrite** configured via `vercel.json`.

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build tool:** Vite 8
- **Styling:** Tailwind CSS 4 (`@tailwindcss/vite`)
- **Routing:** React Router DOM 7
- **Icons:** lucide-react
- **Animation:** framer-motion
- **Linting:** oxlint

## Project Structure

```text
harini-portfolio/
├── public/
│   ├── certificates/          # Certificate images (.webp)
│   ├── images/
│   │   ├── profile/           # Profile photo
│   │   └── projects/          # Project screenshots/visuals
│   ├── resume/                # Resume PDF
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── layout/            # Layout, Navbar, Footer, Container
│   │   ├── projects/          # Project card
│   │   ├── sections/          # Home page sections
│   │   └── ui/                # Reusable UI components/icons
│   ├── data/                  # Portfolio content (profile, projects, skills, etc.)
│   ├── pages/                 # Home, Project detail, Not found
│   ├── types/                 # TypeScript content types
│   ├── App.tsx                # Routes
│   ├── main.tsx               # App entry
│   └── index.css              # Global styles
├── .env.example               # Environment variable template (placeholders only)
├── index.html
├── package.json
├── vercel.json                # SPA rewrite for client-side routing
└── vite.config.ts
```

## Local Setup

### Prerequisites

- Node.js (LTS recommended)
- npm

### Install and run

```bash
npm install
npm run dev
```

The dev server will start with Vite (default: http://localhost:5173).

### Available scripts

```bash
npm run dev           # Start local development server
npm run lint          # Run oxlint
npm run build         # Type-check (tsc --noEmit) and build for production
npm run preview       # Preview the production build locally
npm run test:mapping  # Run skill-project mapping verification (41 tests)
# Filtering tests
npx ts-node --experimental-strip-types scripts/test-filters.ts
# Recommendation tests
npx ts-node --experimental-strip-types scripts/test-recommendations.ts
# Browser E2E tests
npx playwright test tests/portfolio.spec.ts
```

## EmailJS / Contact Form Configuration

**Current status:** EmailJS is **not integrated**. The contact form uses a **mailto fallback** that opens the visitor's email client with a pre-filled draft. No messages are sent automatically and no EmailJS/Gmail credentials are used by the current code.

If you decide to add EmailJS in the future:

1. Create an EmailJS account and configure a service/template.
2. Copy `.env.example` to `.env` for local development.
3. Set the following environment variable names (placeholders only in `.env.example`; never commit real values):

   ```env
   VITE_EMAILJS_SERVICE_ID=your_emailjs_service_id
   VITE_EMAILJS_TEMPLATE_ID=your_emailjs_template_id
   VITE_EMAILJS_PUBLIC_KEY=your_emailjs_public_key
   ```

4. Update the contact form implementation to read values via `import.meta.env.VITE_*` and send via EmailJS.
5. In Vercel, add the same variables in **Project Settings → Environment Variables** (do not commit them to Git).

**Security note:** Never commit `.env` files, Gmail passwords, OAuth secrets, private keys, or EmailJS private credentials. This repo ignores `.env` and `.env.*` (except `.env.example`).

## Deployment (Vercel)

This project is configured for Vercel static deployment with a SPA rewrite (`vercel.json`).

1. Push the repository to GitHub.
2. In Vercel, import the GitHub repository.
3. Use the default Vite settings (or confirm):
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Add any required environment variables in Vercel project settings (none required for the current mailto contact form).
5. Deploy.

The production site is: https://harini-portfolio-rose.vercel.app

## Content Notes

- Portfolio content is maintained in `src/data/`.
- The resume is served from `public/resume/Harini_Dasari_Resume.pdf`.
- Project and profile links point to public GitHub/GitLab/LinkedIn profiles.

## License

No license file is included in this repository. All personal content (name, resume, certificates, images, and project descriptions) belongs to Harini Dasari.

## Testing / Verification

```bash
npm run lint
npm run build
node --experimental-strip-types scripts/verify-skill-project-map.ts
node --experimental-strip-types scripts/test-filters.ts
node --experimental-strip-types scripts/test-recommendations.ts
npx playwright test
```

## Known limitations

- Architecture diagrams are shown only for 3 projects with verified local/source evidence.
- Lighthouse performance/accessibility scores can vary by environment; treat single-run scores as indicative.
- Contact form uses mailto draft (no backend/automatic delivery).
