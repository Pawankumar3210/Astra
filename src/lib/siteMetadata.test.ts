import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { portfolio } from '../content/portfolio.ts'
import {
  renderIndexHtml,
  renderJsonLd,
  renderRobots,
  renderSitemap,
  siteOrigin,
} from './siteMetadata.ts'

const origin = siteOrigin(portfolio.siteUrl)
const template = `<title>__SEO_TITLE__</title>
<meta name="description" content="__SEO_DESCRIPTION__" />
<link rel="canonical" href="__SITE_URL__/" />
<meta property="og:image" content="__OG_IMAGE_URL__" />
<script type="application/ld+json">__JSON_LD__</script>`

describe('site metadata', () => {
  it('fills every metadata placeholder from portfolio data', () => {
    const html = renderIndexHtml(template, portfolio)
    expect(html).toContain(
      `<title>${portfolio.seo.title.replace('&', '&amp;')}</title>`,
    )
    expect(html).toContain(`href="${origin}/"`)
    expect(html).toContain(`${origin}${portfolio.seo.ogImage}`)
    expect(html).not.toMatch(/__[A-Z_]+__/)
  })

  it('generates consistent structured data', () => {
    const json = JSON.parse(renderJsonLd(portfolio))
    expect(json.url).toBe(`${origin}/`)
    expect(json.dateModified).toBe(portfolio.seo.lastModified)
    expect(json.mainEntity.name).toBe(portfolio.owner.name)
    expect(json.mainEntity.description).toBe(portfolio.seo.description)
    expect(json.mainEntity.sameAs).toContain('https://github.com/Pawankumar3210')
  })

  it('generates robots and sitemap files from the production origin', () => {
    expect(renderRobots(portfolio)).toContain(`Sitemap: ${origin}/sitemap.xml`)
    expect(renderSitemap(portfolio)).toContain(`<loc>${origin}/</loc>`)
    expect(renderSitemap(portfolio)).toContain(
      `<lastmod>${portfolio.seo.lastModified}</lastmod>`,
    )
  })

  it('serves a noindex 404 without a canonical homepage URL', () => {
    const html = readFileSync(new URL('../../public/404.html', import.meta.url), 'utf8')
    expect(html).toContain('noindex, nofollow')
    expect(html).not.toContain('rel="canonical"')
    expect(html).toContain('Signal lost')
  })
})
