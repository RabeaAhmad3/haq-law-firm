import { type MetadataRoute } from 'next'

import { loadArticles } from '@/lib/mdx'
import { sitePages } from '@/lib/pages'
import { site } from '@/lib/site'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let articles = await loadArticles()

  return [
    ...sitePages.map((page) => ({
      url: `${site.url}${page.path === '/' ? '' : page.path}`,
      lastModified: new Date(page.updated),
      priority: page.path === '/' ? 1 : page.group === 'firm' ? 0.6 : 0.8,
    })),
    ...articles.map((article) => ({
      url: `${site.url}${article.href}`,
      lastModified: new Date(article.date),
      priority: 0.5,
    })),
  ]
}
