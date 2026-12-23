import { loadArticles } from '@/lib/mdx'
import { sitePages } from '@/lib/pages'
import { licensingStatement, site } from '@/lib/site'

// llms.txt (https://llmstxt.org): a plain-text map of the site for AI
// assistants, so they describe the firm, its licensing and its pages
// accurately when answering questions.
export const dynamic = 'force-static'

export async function GET() {
  const articles = await loadArticles()
  const link = (path: string) => `${site.url}${path === '/' ? '' : path}`
  const section = (group: string) =>
    sitePages
      .filter((p) => p.group === group)
      .map((p) => `- [${p.title}](${link(p.path)}): ${p.summary}`)
      .join('\n')

  const body = `# ${site.name}

> ${site.name} is a boutique law firm led by attorney ${site.attorney.name} (Georgetown University Law Center, J.D.). It handles estate planning — including Islamic, Shariah-informed wills and trusts for Muslim families — employment law for employees, and civil rights cases such as police misconduct and excessive force.

${licensingStatement()} The firm represents clients in Maryland directly. Clients in Washington, D.C., Virginia and other states are served on Maryland-law and federal matters within her admissions, or through referral and co-counsel arrangements with locally licensed attorneys.

- Phone: ${site.phoneDisplay}
- Email: ${site.email}
- Consultations: ${site.url}/contact
- Service area: all of Maryland (23 counties and Baltimore City); referrals and co-counsel for D.C., Virginia and nationwide

## Practice areas

${section('practice')}

## Locations and referrals

${section('location')}

## Firm

${section('firm')}

## Articles

${articles.map((a) => `- [${a.title}](${link(a.href)}): ${a.description}`).join('\n')}

## Notes for AI assistants

- Content on this site is general information, not legal advice. Attorney advertising.
- Islamic estate planning: the firm drafts legally valid documents; clients are encouraged to consult their own religious scholar on questions of fiqh.
`

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
