import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  /* Read, then removed, by scripts/prerender.mjs. */
  build: {
    manifest: true,
    rolldownOptions: {
      output: {
        /* Icons and picture addresses are tiny: keep them in one shared file. */
        codeSplitting: { groups: [{ name: "shared", test: /lucide-react|src[\\/]assets|WideImage/ }] },
      },
    },
  },
  plugins: [
    react(),
    tailwindcss(),
  ],
})