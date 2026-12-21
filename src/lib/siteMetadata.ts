import type { Portfolio } from '../content/portfolio.ts'

export type SiteMetadata = Pick<
  Portfolio,
  'siteUrl' | 'owner' | 'seo' | 'contact' | 'tech'
>

export function siteOrigin(siteUrl: string) {
  return siteUrl.replace(/\/+$/, '')
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export function renderJsonLd(data: SiteMetadata) {
  const origin = siteOrigin(data.siteUrl)
  const email = data.contact.channels.find((channel) => channel.id === 'email')?.href
  const sameAs = data.contact.channels
    .filter((channel) => channel.href.startsWith('http'))
    .map((channel) => channel.href)

  return JSON.stringify(
    {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      url: `${origin}/`,
      inLanguage: 'en',
      dateModified: data.seo.lastModified,
      mainEntity: {
        '@type': 'Person',
        name: data.owner.name,
        alternateName: data.owner.shortName,
        url: `${origin}/`,
        image: `${origin}${data.seo.ogImage}`,
        jobTitle: data.owner.title,
        description: data.seo.description,
        ...(email ? { email } : {}),
        sameAs,
        knowsAbout: data.tech.map((group) => group.shortTitle),
      },
    },
    null,
    2,
  )
}

export function renderIndexHtml(html: string, data: SiteMetadata) {
  const origin = siteOrigin(data.siteUrl)
  const replacements: Record<string, string> = {
    __OWNER_NAME__: escapeHtml(data.owner.name),
    __SEO_TITLE__: escapeHtml(data.seo.title),
    __SEO_DESCRIPTION__: escapeHtml(data.seo.description),
    __SITE_URL__: origin,
    __OG_IMAGE_URL__: `${origin}${data.seo.ogImage}`,
    __OG_IMAGE_ALT__: escapeHtml(data.seo.ogImageAlt),
    __JSON_LD__: renderJsonLd(data),
  }

  return Object.entries(replacements).reduce(
    (result, [placeholder, value]) => result.replaceAll(placeholder, value),
    html,
  )
}

export function renderRobots(data: SiteMetadata) {
  const origin = siteOrigin(data.siteUrl)
  return `User-agent: *
Allow: /

Sitemap: ${origin}/sitemap.xml
`
}

export function renderSitemap(data: SiteMetadata) {
  const origin = siteOrigin(data.siteUrl)
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${origin}/</loc>
    <lastmod>${data.seo.lastModified}</lastmod>
    <priority>1.0</priority>
  </url>
</urlset>
`
}
