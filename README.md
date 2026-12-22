# Harini Dasari — Portfolio

Personal portfolio website for **Harini Dasari** (Python & Full-Stack Developer | AI/ML Enthusiast), built with React, TypeScript, Vite, and Tailwind CSS.

- **Live site:** https://harini-portfolio-rose.vercel.app
- **Repository:** https://github.com/Harini17072004/harini-portfolio

## Features

- **Single-page portfolio** with sections: Hero, About, Education, Skills, Projects, Experience, Contributions, Certifications, and Contact.
- **Project detail pages** (`/projects/:slug`) with problem statement, objective, role, features, tech stack, architecture/workflow, screenshots/visuals, **Associated Skills**, and **Related Projects** recommendations.
- **Skill–Project interlinking:** 
  - Skills section shows 18 canonical skills with project counts and "View all related projects" links.
  - Project cards link mapped technologies to the Skills section.
  - Project detail pages show Associated Skills (canonical + unmapped) and Related Projects (up to 3, ranked by shared canonical skills + documented tech overlap).
  - URL-based filter state: `/?skill=python#projects` navigates and filters automatically.
- **Project filtering** (Projects section):
  - Search by title, technology, or skill (case-insensitive).
  - Filter by 18 skills, 5 categories (Full-Stack, AI/ML, Android, Backend, Open Source), and 7 project types.
  - Combined AND filters with live result counts.
  - Clear filters button; empty state with helpful message.
  - Filters persist in URL; browser back/forward supported.
- **Project detail pages** (`/projects/:slug`) with problem statement, objective, role, features, tech stack, architecture/workflow, screenshots/visuals, **Associated Skills** section (canonical + unmapped), and **Related Projects** section (up to 3 recommendations based on shared canonical skills + unmapped tech overlap).
- **Responsive UI** with mobile navigation and smooth in-page navigation.
- **Data-driven content** managed through TypeScript files in `src/data/`.
- **Contact form with mailto fallback:** the form validates input and opens the visitor's email app with a pre-filled draft (no backend and no automatic message sending).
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
