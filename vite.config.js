import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // GitHub Pages serves under /deutsch-saathi/ when VITE_BASE is set; local dev & relative builds use ./.
  base: process.env.VITE_BASE || './',
  plugins: [react()],
})
