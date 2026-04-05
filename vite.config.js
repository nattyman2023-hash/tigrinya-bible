import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/bible-api': {
        target: 'https://bible.geezexperience.com',
        changeOrigin: true,
        secure: false, // Bypass SSL cert mismatch for the geezexperience.com API
        rewrite: (path) => path.replace(/^\/bible-api/, ''),
      },
    },
  },
})
