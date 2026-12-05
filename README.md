# BIT Patna ACM Student Chapter site
Frontend: `npm install && npm run dev` (http://localhost:5173)
Contact form mail server: copy `.env.example` to `.env`, fill SMTP details, then `npm run dev:all` (runs site and mail server together).
Content: everything lives in `src/data/content.ts` (events, event photos, gallery, team, domains).
Photos: public/gallery (gallery), public/events (event photos), public/team, public/posters.
Hosting: the mail server (server/index.js) needs a Node host (Render, Railway, a VPS). If the site is hosted elsewhere, set CORS_ORIGIN on the server and VITE_API_URL when building the site.
"# acm-site" 
