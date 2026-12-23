/**
 * Tells Bing and other IndexNow search engines which pages changed.
 * Run after a production deploy: npm run indexnow
 * The key is public by design; it must match public/<key>.txt.
 */
const host = 'haqlegal.com'
const key = '13f23591aff5db9a0eb240a852e5dc5b'
const base = `https://${host}`

const keyFile = await fetch(`${base}/${key}.txt`)
if (!keyFile.ok || (await keyFile.text()).trim() !== key) {
  throw new Error('Key file is not live yet. Deploy first, then run this.')
}

const sitemap = await fetch(`${base}/sitemap.xml`)
if (!sitemap.ok) throw new Error(`Sitemap returned ${sitemap.status}`)
const urlList = [...(await sitemap.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map(
  (match) => match[1],
)

const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({
    host,
    key,
    keyLocation: `${base}/${key}.txt`,
    urlList,
  }),
})
if (!response.ok) {
  throw new Error(
    `IndexNow returned ${response.status}: ${await response.text()}`,
  )
}
console.log(`Submitted ${urlList.length} URLs (${response.status}).`)
