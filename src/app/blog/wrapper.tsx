import { ContactSection } from '@/components/ContactSection'
import { Container } from '@/components/Container'
import { FadeIn } from '@/components/FadeIn'
import { MDXComponents } from '@/components/MDXComponents'
import { PageLinks } from '@/components/PageLinks'
import { RootLayout } from '@/components/RootLayout'
import { formatDate } from '@/lib/formatDate'
import { JsonLd } from '@/components/JsonLd'
import { article as articleSchema, breadcrumbs } from '@/lib/schema'
import { type Article, type MDXEntry, loadArticles } from '@/lib/mdx'

export default async function BlogArticleWrapper({
  article,
  children,
}: {
  article: MDXEntry<Article>
  children: React.ReactNode
}) {
  let allArticles = await loadArticles()
  // `article` is the post's raw metadata export, so look its href up.
  let href =
    allArticles.find(({ metadata }) => metadata === article)?.href ?? '/blog'
  let moreArticles = allArticles
    .filter(({ metadata }) => metadata !== article)
    .slice(0, 2)

  return (
    <RootLayout>
      <JsonLd
        data={[
          articleSchema({
            path: href,
            title: article.title,
            description: article.description,
            date: article.date,
          }),
          breadcrumbs([
            { name: 'Resources', path: '/blog' },
            { name: article.title, path: href },
          ]),
        ]}
      />
      <Container as="article" className="mt-24 sm:mt-32 lg:mt-40">
        <FadeIn>
          <header className="mx-auto flex max-w-5xl flex-col text-center">
            <h1 className="mt-6 font-display text-5xl font-medium tracking-tight text-balance text-burgundy-900 sm:text-6xl">
              {article.title}
            </h1>
            <time
              dateTime={article.date}
              className="order-first text-sm text-warm-600"
            >
              {formatDate(article.date)}
            </time>
            <p className="mt-6 text-sm font-semibold text-burgundy-900">
              by {article.author.name}, {article.author.role}
            </p>
          </header>
        </FadeIn>

        <FadeIn>
          <MDXComponents.wrapper className="mt-24 sm:mt-32 lg:mt-40">
            {children}
          </MDXComponents.wrapper>
        </FadeIn>
      </Container>

      {moreArticles.length > 0 && (
        <PageLinks
          className="mt-24 sm:mt-32 lg:mt-40"
          title="More articles"
          pages={moreArticles}
        />
      )}

      <ContactSection />
    </RootLayout>
  )
}
