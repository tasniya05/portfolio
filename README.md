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
