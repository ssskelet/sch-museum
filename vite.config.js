import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' позволяет сайту работать и на GitHub Pages в подпапке,
// и на обычном хостинге в корне домена.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    target: 'es2020',
    cssMinify: true,
  },
})
