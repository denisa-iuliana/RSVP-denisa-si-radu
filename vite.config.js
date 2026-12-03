/* global process */
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// BASE_PATH is set by the GitHub Pages workflow to "/<repo-name>/"; locally it's "/".
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react()],
})
