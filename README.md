# Developer Portfolio — cheovermeyer.com

Personal portfolio for Che Overmeyer — a single-page React app showcasing projects, skills and experience as a full-stack developer (React / Next.js / TypeScript / Django).

## ✦ Stack

- **React 19 + TypeScript + Vite**
- **React Router 7** for client-side routing
- **Motion** for subtle entrance animations
- **Tailwind CSS v4** (project pages/components) + CSS modules for layout
- **lucide-react** icons
- Content and image assets optimised for performance (WebP, lazy loading, preloaded LCP avatar)

## ✦ Features

- Modern glass UI on the original peaks background (dark + light themes, remembered in `localStorage`)
- Responsive layout with swipe navigation for the interactive demo pages
- Accessible navigation (skip link, keyboard-accessible arrows, Escape-to-close menu, focus styles)
- SEO-ready: dynamic per-route titles/descriptions/canonicals, Open Graph + Twitter cards, `Person`/`WebSite`/`ProfilePage` JSON-LD, `robots.txt`, `sitemap.xml`
- Custom 404 route and `noindex` handling for demo routes
- Optimised WebP screenshots and tech icons

## ✦ Getting Started

```bash
git clone https://github.com/Cheplusplus/portfolio
cd portfolio
npm install
npm run dev
```

Local dev server: `http://localhost:5173` (or the port Vite prints).

```bash
npm run build    # type-check + production build → dist/
npm run preview  # preview the production build
```

## ✦ Folder Structure

```text
src/
├── components/     # Header, Card, Profile, Modal, Seo, demos
├── pages/          # Home, Projects, NotFound
├── lib/            # helpers
├── assets/         # SVG backgrounds / source icons
├── App.tsx         # layout, header, footer, theme
└── main.tsx        # routes + entry point
public/
├── media/          # optimised project shots + tech icons
├── favicon*, site.webmanifest, og-image.png
├── robots.txt, sitemap.xml, _redirects
netlify.toml        # Netlify build + SPA redirect + headers
```

## ✦ Deploying to Netlify

This is a static SPA — Netlify needs one rule: serve `index.html` for unknown paths.

1. Push the repo to GitHub and create a new Netlify site from it.
2. Netlify reads `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Node version: 22
   - SPA fallback: `/* → /index.html (200)`
3. Add your domain under **Domain management**:
   - **Netlify DNS:** change your registrar's nameservers to the ones Netlify shows. Netlify creates the DNS records and provisions HTTPS automatically.
   - **External DNS:** add an apex `A` record to Netlify's load balancer and a `www` `CNAME` to your `*.netlify.app` address (or use your provider's ALIAS/ANAME support).
4. Wait for DNS + SSL, enable **Force HTTPS**, then point `cheovermeyer.com` at Netlify.
5. Only then remove the old Vercel project/domain — this avoids downtime while DNS propagates.

**Analytics:** Vercel Analytics has been removed. On Netlify, enable **Netlify Analytics** in the dashboard (server-side, no code needed) or add a lightweight tool like Plausible/Umami if you prefer client-side events.

## ✦ Contact

[chephoto@rocketmail.com](mailto:chephoto@rocketmail.com) · [GitHub](https://github.com/Cheplusplus) · [LinkedIn](https://www.linkedin.com/in/che-overmeyer-1632a394/)
