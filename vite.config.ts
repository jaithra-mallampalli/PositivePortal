import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages serves this repo from /PositivePortal/, so asset URLs need that prefix.
export default defineConfig({
  base: '/PositivePortal/',
  plugins: [react()],
})
