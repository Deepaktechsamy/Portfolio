import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        // Split vendor code so the app bundle stays small and long-term cacheable.
        manualChunks(id) {
          if (!id.includes('node_modules')) return
          if (/framer-motion|motion-dom|motion-utils/.test(id)) return 'motion'
          if (/react-icons|lucide-react/.test(id)) return 'icons'
          return 'vendor'
        },
      },
    },
  },
})
