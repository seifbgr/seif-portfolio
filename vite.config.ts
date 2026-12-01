import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base: './' keeps asset paths relative, so the build works on Vercel,
// Netlify and GitHub Pages (including project sub-paths) without changes.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    // Inline the small SVG logos into the bundle; keep the photo as a file.
    assetsInlineLimit: (file) => file.endsWith('.svg'),
  },
})
