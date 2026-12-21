import { type MetadataRoute } from 'next'

import { site } from '@/lib/site'

// AI search and assistant crawlers, named explicitly so the welcome is
// unambiguous. Being crawlable by these is what lets ChatGPT, Claude,
// Perplexity, Gemini and Apple Intelligence cite the firm in answers.
const aiCrawlers = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'Bingbot',
  'DuckAssistBot',
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/' },
      { userAgent: aiCrawlers, allow: '/' },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  }
}
