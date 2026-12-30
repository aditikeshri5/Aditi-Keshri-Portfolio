# Aditi Keshri portfolio

React, TypeScript, Tailwind CSS, Framer Motion, Lucide, Vite.

## Run
Needs Node 20.19+ or 22.12+.

    npm install
    npm run dev        # http://localhost:5173
    npm run build      # production build in dist/
    npm run preview

## Structure
    src/data/portfolio.ts   all editable text, links, project data
    src/components/         Navbar, Hero, About, Skills, Projects, Visuals, Experience, Milestones, Contact, Footer, ui
    src/pages/              Home, ProjectDetails, NotFound
    public/                 resume.pdf, images/, favicon.svg, og-image.png
    vite.config.ts          detects which images exist
    vercel.json             makes /projects/... links work on refresh

## Add your assets
| What | Where |
|---|---|
| Photo (portrait, 4:5) | `public/images/profile.jpg` |
| EventSphere screens (9:19) | `public/images/projects/eventsphere/` : home, discovery, details, saved |
| Firewaalz screens (16:10) | `public/images/projects/firewaalz/` : dashboard, threats, risk, app-security |
| AISecMonitor screens (16:10) | `public/images/projects/aisecmonitor/` : dashboard, analytics, anomalies |
| Resume | replace `public/resume.pdf` |

png, jpg, jpeg and webp all work. File names are lowercase. Missing files show placeholders.
Export images at about 1600px wide (screens) or 800x1000 (photo), ideally under 300 KB.

## Links
Fill `links` for each project in `src/data/portfolio.ts`. Buttons appear only for full http(s) URLs.
Certificate URLs and internship dates are optional fields in the same file.

## Contact form
Until configured, Send opens the visitor's email app.
For direct delivery, get a free key at https://web3forms.com, then add `VITE_WEB3FORMS_KEY` in Vercel
(Project > Settings > Environment Variables) and redeploy, or paste it into `portfolio.ts`.

## Deploy to Vercel
1. Push this folder to a new GitHub repository.
2. At vercel.com choose Add New > Project and import it. The Vite preset is detected.
3. Deploy. Later pushes redeploy automatically.

Or from this folder: `npx vercel` then `npx vercel --prod`.
With a custom domain, set `VITE_SITE_URL=https://yourdomain` so social previews use it.

## Before publishing
- Your phone number is public on the site and in the resume PDF. Set `phone: ''` to hide it on the page.
- Check that GRSE allows the internship metrics and any AISecMonitor screenshots to be public.
