import { defineConfig, loadEnv } from 'vite'
import tailwind from '@tailwindcss/vite'

export default defineConfig(({ mode }) => {
  const env = { ...loadEnv(mode, process.cwd(), 'VITE_'), ...process.env }
  const site = env.VITE_SITE_URL ? new URL('/', env.VITE_SITE_URL).href : ''
  const image = site && env.VITE_SOCIAL_IMAGE ? new URL(env.VITE_SOCIAL_IMAGE, site).href : ''
  return {
    plugins: [tailwind(), {
      name: 'portfolio-metadata',
      transformIndexHtml(html) {
        const tags = []
        if (site) tags.push(
          { tag: 'link', attrs: { rel: 'canonical', href: site } },
          { tag: 'meta', attrs: { property: 'og:url', content: site } },
        )
        if (image) {
          html = html.replace('name="twitter:card" content="summary"', 'name="twitter:card" content="summary_large_image"')
          tags.push(
            { tag: 'meta', attrs: { property: 'og:image', content: image } },
            { tag: 'meta', attrs: { name: 'twitter:image', content: image } },
          )
        }
        return { html, tags }
      },
      generateBundle() {
        this.emitFile({ type: 'asset', fileName: 'robots.txt', source: 'User-agent: *\nAllow: /\n' + (site ? 'Sitemap: ' + site + 'sitemap.xml\n' : '') })
        if (site) this.emitFile({
          type: 'asset', fileName: 'sitemap.xml',
          source: '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' + site + '</loc></url></urlset>',
        })
      },
    }],
  }
})