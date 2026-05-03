import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Don't wipe the dist folder before building
    // (avoids permission issues in some environments)
    emptyOutDir: false,
  },
})
