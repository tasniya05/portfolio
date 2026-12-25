# Tasniya Khatun: portfolio

Personal portfolio site built with **React and TypeScript** (Vite as the dev server and bundler). Two pages: the portfolio (`/`) and a personal "Off the clock" page (`/tas/`).

## Run it

Needs Node.js 20.19+ (or 22+).

```bash
npm install
npm run dev      # opens on http://localhost:5173
npm run build    # production build into dist/
npm run preview  # serve the production build
```

## Edit content

- Portfolio text (intro, work, projects, skills, marks, links): `src/data/content.ts`
- Off the clock page (plants, sections, photos and credits): `src/data/me.ts`
- Photos and plant pictures: `public/tas/photos/` and `public/tas/plants/`
- Colours: CSS variables at the top of `src/index.css`

## Structure

```
src/
  data/content.ts      portfolio text
  data/me.ts           Off the clock text and photos
  components/          Header, Timeline, SkillMap, Marks, Album, icons, theme toggle
  App.tsx              portfolio page
  AboutMe.tsx          Off the clock page
  url.ts               adds the hosting base path to links and images
  index.css            theme and styles
public/                favicon, plant pictures, photos
.github/workflows/     GitHub Pages deploy
```

## Deploy to GitHub Pages

The site is fully static, so GitHub Pages can host it. A normal repo is served at
`https://<username>.github.io/<repo-name>/`; the build reads the base path from `BASE_PATH`, so links,
images and the `/tas/` page work under that address. (A repo named `<username>.github.io` is served from the root.)

### Option 1: automatic (GitHub Action)

`.github/workflows/deploy.yml` builds and publishes the site every time you push to `main`.

1. Push this folder to a GitHub repo (branch `main`).
2. In the repo: **Settings > Pages > Build and deployment > Source**, choose **GitHub Actions**.
3. Push (or open the **Actions** tab and run "Deploy to GitHub Pages"). The address appears in the workflow run and in Settings > Pages.

### Option 2: by hand (no Action)

Build with your repo name as the base path, then push the `dist` folder to a `gh-pages` branch:

```bash
BASE_PATH=/<repo-name>/ npm run build
npx gh-pages -d dist
```

Then in **Settings > Pages**, set Source to **Deploy from a branch**, branch `gh-pages`, folder `/ (root)`.
Repeat both commands after every change. If you use this option, delete `.github/workflows/deploy.yml`
or leave Pages set to the branch, so the two don't compete.
