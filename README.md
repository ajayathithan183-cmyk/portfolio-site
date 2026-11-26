# Ajayathithan G: portfolio site

Next.js 16 + TypeScript + Tailwind CSS, exported as a static site (`out/`) and hosted on Netlify.

## Run it on your Mac

```bash
npm install
npm run dev
```

Then open http://localhost:3000. `npm run build` makes the deployable `out/` folder.

## Where things live

| What | File |
|---|---|
| Name, email, phone, LinkedIn, site address, skills, certifications | `src/lib/site.ts` |
| Blog posts | `src/lib/posts.tsx` (add an object to the `posts` array) |
| Home page sections | `src/app/page.tsx` |
| Projects page | `src/app/projects/page.tsx` |
| Colours, fonts, layout | `src/app/globals.css` |
| Hero dot stream, repair loop, migration grid, skills console | `src/components/` |

Every fact on the site comes from the base resume. Keep it that way when you edit.

## Deploy (GitHub + Netlify, free)

1. Create an empty repository on GitHub, for example `portfolio-site`.
2. Push this folder to it. GitHub shows the repository's URL on the empty repository page; use it after `git remote add origin`:
   ```bash
   git add -A
   git commit -m "Portfolio site"
   git branch -M main
   git remote add origin <the URL GitHub shows>
   git push -u origin main
   ```
3. On netlify.com: Add new site → Import an existing project → GitHub → pick the repository.
   Netlify reads `netlify.toml`, so the build command (`npm run build`) and publish folder (`out`) are already set.
4. In Site configuration → Change site name, set it to `ajayathithan` so the address is `https://ajayathithan.netlify.app`.
   If that name is taken, pick another and update `SITE_URL` in `src/lib/site.ts` so the sitemap and search metadata use the right address.
5. Every push to `main` redeploys the site.
