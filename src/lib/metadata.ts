import { type Metadata } from 'next'

export const homeTitle =
  'Haq Law Firm | Maryland Estate Planning, Employment & Civil Rights'

export const homeDescription =
  'Haq Law Firm provides wills, trusts, and Islamic estate planning, plus employment discrimination and civil rights representation, serving Maryland with co-counsel for D.C., Virginia and beyond.'

export function pageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  const fullTitle = path === '/' ? title : `${title} | Haq Law Firm`
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: 'Haq Law Firm',
      locale: 'en_US',
      type: 'website',
      images: ['/opengraph-image'],
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description },
  }
}
