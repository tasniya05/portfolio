import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'

// Two pages: the portfolio (/) and the personal page (/tas/).
// BASE_PATH is set by the GitHub Pages workflow (e.g. /my-repo/); locally the site runs from /.
export default defineConfig({
  base: process.env.BASE_PATH ?? '/',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        tas: resolve(import.meta.dirname, 'tas/index.html'),
      },
    },
  },
})
