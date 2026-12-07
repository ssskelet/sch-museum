import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// CSP добавляется только в production-сборку.
// В dev-режиме она мешала бы Vite (HMR, inline-preamble) и при открытии
// с телефона по локальному IP ломала загрузку скриптов.
// На реальном хостинге HTTPS-заголовки задаёт public/_headers.
const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "media-src 'self'",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
].join('; ')

function productionCsp() {
  return {
    name: 'production-csp',
    apply: 'build',
    transformIndexHtml() {
      return [
        {
          tag: 'meta',
          attrs: {
            'http-equiv': 'Content-Security-Policy',
            content: contentSecurityPolicy,
          },
          injectTo: 'head-prepend',
        },
      ]
    },
  }
}

// base: './' позволяет сайту работать и на GitHub Pages в подпапке,
// и на обычном хостинге в корне домена.
export default defineConfig({
  base: './',
  plugins: [react(), productionCsp()],
  build: {
    target: 'es2020',
    cssMinify: true,
  },
})
