import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages serves project sites from /<repo>/. The deploy workflow sets
  // BASE_PATH automatically; locally (and on a custom domain) it stays "/".
  base: process.env.BASE_PATH || '/',
  plugins: [react(), tailwindcss()],
})
