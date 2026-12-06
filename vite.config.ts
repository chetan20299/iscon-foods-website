import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/** Writes robots.txt and sitemap.xml at build time using VITE_SITE_URL. */
function seoFiles(site: string): Plugin {
  const today = new Date().toISOString().slice(0, 10)
  const pages = ['/', '/privacy.html', '/terms.html']
  return {
    name: 'seo-files',
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n` })
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
          .map((p) => `  <url><loc>${site}${p}</loc><lastmod>${today}</lastmod></url>`)
          .join('\n')}\n</urlset>\n`,
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const site = (loadEnv(mode, '.').VITE_SITE_URL || 'http://localhost:4173').replace(/\/$/, '')
  return { plugins: [react(), tailwindcss(), seoFiles(site)] }
})
