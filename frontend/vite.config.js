// React JSX support ke liye Vite plugin import hai.
import react from '@vitejs/plugin-react'
// Vite configuration define karne ka helper import hai.
import { defineConfig } from 'vite'

// Vite ko React plugin ke saath configure karta hai.
export default defineConfig({
  // JSX files ko React ke taur par transform karta hai.
  plugins: [react()],
})
