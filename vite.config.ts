/// <reference types="vitest/config" />
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { portfolio } from './src/content/portfolio.ts'
import {
  renderIndexHtml,
  renderRobots,
  renderSitemap,
} from './src/lib/siteMetadata.ts'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

function siteMetadataPlugin(): Plugin {
  return {
    name: 'astra-site-metadata',
    transformIndexHtml(html: string) {
      return renderIndexHtml(html, portfolio)
    },
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: renderRobots(portfolio),
      })
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: renderSitemap(portfolio),
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), siteMetadataPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts', 'src/**/*.test.tsx'],
    pool: 'threads',
  },
})
