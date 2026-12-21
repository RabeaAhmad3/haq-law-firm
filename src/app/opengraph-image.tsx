import { ImageResponse } from 'next/og'

export const alt =
  'Haq Law Firm — Estate Planning, Islamic Wills & Trusts, Employment and Civil Rights'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

// Default share image for every page that does not define its own.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#4d1722',
          padding: '72px 80px',
          color: '#ffffff',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', fontSize: 44, fontWeight: 700 }}>
          <span>HAQ</span>
          <span style={{ color: '#B8A088', marginLeft: 14 }}>LAW</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 68, fontWeight: 600, lineHeight: 1.1 }}>
            Protecting Your Rights. Preserving What You Leave Behind.
          </div>
          <div style={{ marginTop: 28, fontSize: 30, color: '#e8c5cc' }}>
            Estate Planning · Islamic Wills &amp; Trusts · Employment · Civil
            Rights
          </div>
        </div>
        <div style={{ fontSize: 26, color: '#DDD5C8' }}>
          haqlegal.com · (240) 490-2868
        </div>
      </div>
    ),
    size,
  )
}
