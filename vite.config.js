import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react()],
  base: "/bfet-school-website/",
  build: {
    assetsInlineLimit: 0,
    rolldownOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react/') || id.includes('node_modules/react-dom/') || id.includes('node_modules/react-router-dom/')) {
            return 'react-vendor';
          }
          if (id.includes('node_modules/bootstrap/')) {
            return 'bootstrap-vendor';
          }
          if (id.includes('node_modules/aos/')) {
            return 'animation-vendor';
          }
          if (id.includes('node_modules/lucide-react/') || id.includes('node_modules/@phosphor-icons/')) {
            return 'icons';
          }
        },
      },
    },
  },
})
