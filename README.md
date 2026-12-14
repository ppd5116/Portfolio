# Pallavi Das: portfolio (Astro)

All the text is in `src/data/site.ts`. Pages are in `src/pages/` (Home, Research,
Projects, Experience), shared parts in `src/components/`,
and the styles in `src/styles/global.css`. The animated hero is `src/components/Hero.astro`.

## Run it locally
    npm install
    npm run dev      # http://localhost:4321
    npm run build    # static site in dist/

## Deploy on Vercel
`vercel.json` tells Vercel this is an Astro site (build `npm run build`,
output `dist`), so the existing pallavidas-portfolio project needs no
settings change. Astro needs Node 22.23 or newer; `package.json` asks for it.

To publish, replace everything in the Portfolio repo with these files
(the old React files, `build/`, `Dockerfile`, `app.yaml` and the rest can go)
and push to the main branch. Vercel rebuilds the live site from that push.
Pushing to a new branch first gives you a Vercel preview link to check.

## Notes
- ORBIT is left off on purpose until IJCNN 2027 reviews are back.
- The old contact form (EmailJS) is replaced by plain email and profile links.
