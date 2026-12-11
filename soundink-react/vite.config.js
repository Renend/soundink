import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  base: '/soundink/',
  plugins: [react()],
  server: {
    fs: {
      // The shared Icons/ folder lives in the repo root, outside this project; without this the dev server
      // refuses icons referenced only from CSS (e.g. the volume and grid slider thumbs show up blank)
      allow: ['..'],
    },
  },
})
