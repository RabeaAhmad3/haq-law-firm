# Haq Law Firm — SEO & AEO Plan

_Drafted December 2026. Goals: rank in Maryland for estate planning, Islamic (Shariah-informed) estate planning, employment law and civil rights; win referrals from D.C. and Virginia; capture national inquiries for co-counsel._

SEO = ranking in Google/Bing. AEO (answer-engine optimization) = being the firm ChatGPT, Google AI Overviews, Perplexity, Claude, Gemini and Siri name and cite. The two share most of the work. AEO adds three extra requirements: content written as direct answers, one consistent identity for the firm across the web, and third-party mentions that the AI systems trust.

---

## 1. Ground rules (read first)

These are about compliance, not style. Ranking is never worth a bar complaint.

- **Licensing drives wording.** Maheen is admitted in Maryland; D.C. application pending; not admitted in Virginia. D.C., Virginia and national pages promise only Maryland/federal matters or **co-counsel/referral**. All of this reads from `src/lib/site.ts`. When D.C. admission comes through, set `dcAdmitted: true` and the D.C. page rewrites itself.
- **No "specialist," "expert," "best" or "top" claims** (Md. Rule 19-307.1 / 19-307.4). Keep "Attorney Advertising" in the footer.
- **Reviews:** never offer anything in exchange for a review, never write or edit them, and never post client details when replying. Responding with "thank you for your kind words" is fine. Don't confirm that the reviewer is a client.
- **No virtual-office address on Google.** The firm is a **service-area business** with the address hidden (decided Dec 2026).
- **All legal content is reviewed by Maheen before it goes live.** Every new page shows a "Last reviewed" date. Change `REVIEWED` in `src/lib/related.ts` whenever she reviews a page.

---

## 2. Keyword and page map

One page per search intent, so our own pages don't compete with each other.

| Page | Primary searches it targets |
|---|---|
| `/` | Haq Law Firm, Maheen Haq, Maryland estate planning and civil rights lawyer |
| `/estate-planning` | estate planning attorney, wills and trusts lawyer, power of attorney lawyer |
| `/islamic-estate-planning` | Islamic will, Islamic estate planning, Muslim estate planning attorney, shariah compliant will/trust, wasiyyah, fara'id, Muslim will Maryland |
| `/employment` | employment lawyer for employees, discrimination lawyer, wrongful termination lawyer, religious discrimination at work |
| `/civil-rights` | civil rights attorney, police misconduct lawyer, excessive force attorney, §1983 lawyer |
| `/maryland` | Maryland lawyer + county names (Montgomery, Prince George's, Howard, Baltimore…) |
| `/maryland/estate-planning` | Maryland estate planning attorney, Maryland will requirements, Maryland probate, Maryland inheritance tax |
| `/maryland/employment-law` | Maryland employment lawyer, MCCR complaint, Maryland discrimination lawyer, Montgomery County employment lawyer |
| `/maryland/civil-rights` | Maryland civil rights attorney, Maryland police brutality lawyer, LGTCA notice |
| `/washington-dc` | DC employment lawyer (Maryland job), DC Muslim estate planning, DC resident Maryland property |
| `/virginia` | Northern Virginia Islamic will, Virginia resident Maryland property probate |
| `/co-counsel` | Islamic estate planning attorney [any state], co-counsel civil rights, attorney referral |

**Do not** build one thin page per city or county ("Rockville estate planning lawyer," "Bethesda…"). Google treats those as doorway pages and demotes them. County coverage goes on `/maryland` and in the Google Business Profile service areas. Add a county page only once there is real county-specific content, such as a case result or a local court guide.

---

## 3. Already done in this branch (technical SEO and AEO)

- **Schema.org knowledge graph** in every page (`src/lib/schema.ts`): `LegalService` (firm) + `Person` (Maheen) + `WebSite`, linked by stable `@id`s, with `areaServed` covering all 24 Maryland jurisdictions plus D.C. and Virginia. Credentials are included (Georgetown J.D., Maryland Bar), along with a `sameAs` hook for profiles.
- Page-level `Service`, `BreadcrumbList`, `FAQPage`, `WebPage` (with `reviewedBy`/`lastReviewed`), `Article` on blog posts and `ProfilePage` on About.
- Removed the old homepage JSON-LD, which was malformed (an `Attorney` with a nested `@graph`).
- **8 new pages**: Islamic estate planning pillar, Maryland hub, 3 Maryland practice pages, D.C., Virginia, co-counsel.
- **FAQ sections** (visible and in markup) on all practice pages. Every page also opens with a 40–60 word "quick answer" box, which is the format AI Overviews and assistants quote.
- **Author/E-E-A-T byline** on new pages: "By Maheen Haq · Last reviewed …", linked to About.
- **`/llms.txt`**: plain-text summary of the firm, its licensing and every page, for AI assistants.
- **robots.txt** explicitly allows AI search crawlers (GPTBot, OAI-SearchBot, ClaudeBot, Claude-SearchBot, PerplexityBot, Google-Extended, Applebot-Extended…).
- **Sitemap** built from one page registry (`src/lib/pages.ts`) with honest `lastmod` dates, not "now" on every build.
- **Share image** (`/opengraph-image`) on every page, and `summary_large_image` Twitter cards.
- Canonical URLs on blog posts. The Resources/blog link is back in the footer.
- Titles shortened to under ~65 characters so Google doesn't cut them off.
- Footer: "Areas We Serve" links and a licensing statement generated from config.

---

## 4. Off-site setup (needs Maheen's accounts; highest impact first)

### Week 1–2: identity and local
1. **Google Business Profile.** Category: _Estate Planning Attorney_ (primary). Secondary: _Employment Attorney_, _Civil Rights Attorney_, _Lawyer_. Set it up as a **service-area business**: hide the address and list Maryland counties plus D.C. Add services matching the practice pages, Q&A seeded with the FAQ answers, real photos of Maheen, and a link to the site. Use the same phone everywhere: (240) 490-2868.
2. **Google Search Console.** It is already verified, so submit `sitemap.xml` and request indexing of the new pages.
3. **Bing Webmaster Tools.** Import from Search Console. **This matters for ChatGPT search and Copilot, which draw on Bing's index.** Also claim **Bing Places**.
4. **Apple Business Connect.** This feeds Siri, Apple Maps and Apple Intelligence.
5. Add every profile URL created here to `site.sameAs` in `src/lib/site.ts`.

### Week 2–4: legal directories (citations + AI trust signals)
Use the same name, phone, website and practice description everywhere:
- Avvo, Justia Lawyer Directory, FindLaw, Martindale-Hubbell / Lawyers.com, Super Lawyers profile (free listing), Nolo
- Maryland State Bar Association lawyer referral service, plus county bar associations (Montgomery, Prince George's, Howard, Baltimore City/County)
- **Muslim community directories:** National Association of Muslim Lawyers (NAML), Muslim Bar Associations (e.g., Muslim Bar Association of Maryland/D.C. area, if active), CAIR chapter referral lists (Maryland, D.C., Virginia), ISNA/MAS/ICNA local chapters, Muslim business directories
- NELA (National Employment Lawyers Association) and its Metro Washington chapter; National Lawyers Guild; National Police Accountability Project (NPAP). These are the strongest referral networks for employment and civil rights work, nationally and in D.C./Virginia.
- Georgetown Law alumni directory, UMBC alumni network

### Ongoing: reviews
- Goal: 25+ Google reviews in year one, a steady 2–4 per month. Send each satisfied client a direct review link when the matter closes. Estate planning clients are the easiest to ask, since there is no adversary and the relationship ends warmly.
- Reply to every review within a week, within the compliance limits in section 1.

### Ongoing: authority and links (the biggest long-term ranking factor)
- **Masjid partnerships:** run a free "Islamic Wills 101" talk at Maryland masajid (e.g., Islamic Center of Maryland in Gaithersburg, Dar-us-Salaam, Islamic Society of Baltimore, Muslim Community Center Silver Spring, Islamic Society of Germantown). Each one typically yields a mention or link on their event page, attendees who become clients, and word-of-mouth referrals. Repeat during Ramadan, when interest in giving and wills peaks.
- **Media and podcasts:** Muslim community podcasts, Maryland Matters and Baltimore Banner commentary on police accountability, and guest posts on Muslim personal-finance sites (Islamic finance blogs link out to Islamic estate planners).
- **Co-counsel network:** build relationships with 3–5 Islamic estate planning and employment attorneys in Virginia, D.C., and high-demand states (Texas, Illinois, California, New Jersey, New York, Michigan, Georgia). Each relationship brings reciprocal referrals and, often, a link from their site.
- **Unlinked mentions** count for AEO even without a link: AI systems learn from text that names "Haq Law Firm" with "Islamic estate planning" in Maryland.

---

## 5. AEO playbook (being the answer AI gives)

1. **Write answer-first.** Every page and article opens with a 1–3 sentence direct answer, then the detail. Use question-shaped H2s ("How long do I have to file…?"). The new pages follow this pattern; keep it for all new content.
2. **Be specific and citable.** Use numbers, statutes and deadlines (e.g., "300 days," "two credible witnesses," "$5 million exemption"). AI engines quote concrete facts, not marketing copy.
3. **Keep one identity everywhere.** The same firm description, phone and practice list on the site, Google, Bing, Apple and directories. The `sameAs` list in `site.ts` ties them together.
4. **Show authorship.** Use Maheen's name, credentials and review date on every legal page, and build out her About page: bar admissions, notable cases, talks and publications.
5. **Get third-party mentions** (section 4), because AI systems weigh what others say about a firm more than what it says about itself.
6. **Check monthly** what the assistants say. Ask ChatGPT, Perplexity, Gemini, Claude and Google (AI Mode) questions like:
   - "Who is a good Islamic estate planning lawyer in Maryland?"
   - "How do I make an Islamic will in Maryland?"
   - "Maryland employment lawyer for religious discrimination"
   - "Police misconduct lawyer Prince George's County"
   - "Muslim estate planning attorney near Washington DC"

   Log whether Haq Law Firm appears and which sources each assistant cites. Pursue the cited sources: get listed, quoted or linked there.

---

## 6. Content calendar (2 pieces/month; Maheen reviews each)

Each piece answers one real question, links to its practice page, and ends with a call to action. Publish in `src/app/blog/<slug>/page.mdx`.

**Islamic estate planning** (the best opportunity for national reach: high intent, little competition)
- How to write an Islamic will that's valid in Maryland (step by step)
- Fara'id explained: who inherits what (with a simple chart), and where U.S. law differs
- The one-third rule: charitable bequests, sadaqah jariyah and waqf-style trusts
- The Maryland elective share and Islamic inheritance: what couples should know
- Islamic estate planning for converts and mixed-faith families
- Retirement accounts, life insurance and Islamic inheritance: beneficiary designations
- Islamic burial wishes: how to document ghusl, janazah and prompt burial
- Guardianship for Muslim children: naming a guardian in your will
- Ramadan checklist: updating your will and zakat planning

**Estate planning (Maryland)**
- Maryland will requirements in 2027
- Maryland probate: small estate vs. regular estate
- Maryland estate tax vs. inheritance tax
- Do I need a living trust in Maryland?
- Own property in Maryland but live in D.C. or Virginia? Avoiding ancillary probate

**Employment**
- Religious accommodation at work after _Groff v. DeJoy_: prayer, hijab, Ramadan, Eid
- How to file an MCCR complaint (and how it differs from an EEOC charge)
- Montgomery County and Prince George's County human rights laws: extra protections
- Retaliation: what it is and how to prove it
- Unpaid wages in Maryland: the treble damages rule

**Civil rights**
- The LGTCA one-year notice: the deadline that ends Maryland police cases
- What to do after police use force: a checklist
- Maryland Police Accountability Act: what changed
- Rights of incarcerated people in Maryland: grievances, medical care, religious practice

Also refresh the three existing 2024 blog posts. Add Maryland-specific details and quick-answer openings, then update their `date`.

---

## 7. Measurement

| What | Where | Target (12 months) |
|---|---|---|
| Indexed pages and impressions | Search Console | All pages indexed; impressions growing every month |
| Rankings for key terms (section 2) | Search Console queries report | Top 3 for "Islamic estate planning Maryland/Muslim will Maryland"; top 10 for Maryland estate planning and employment terms |
| Google Business Profile calls and website clicks | GBP Insights | Steady monthly growth |
| Reviews | GBP | 25+ |
| AI mentions | Monthly prompt check (section 5) | Named for Islamic estate planning in Maryland across at least 3 assistants |
| Leads by source | Contact form: add a "How did you hear about us?" field; track Vercel Analytics referrers (chatgpt.com, perplexity.ai) | Know which channel produces clients |

---

## 8. Before merging this branch: Maheen's checklist

- [ ] Read every new page for legal accuracy, especially deadlines, Maryland tax rules, the elective share and civil rights notice rules.
- [ ] Confirm the services listed are ones she takes. New mentions to check: false arrest, malicious prosecution, religious rights of incarcerated people, religious accommodation claims, unpaid wages.
- [ ] Confirm consultations can be done by phone/video (stated on `/maryland`).
- [ ] Confirm the co-counsel fee statement ("does not increase the total fee because of the division") reflects firm policy.
- [ ] Fill in `federalCourts` in `src/lib/site.ts`, and confirm `foundingYear` (2025, taken from Maheen's LinkedIn).
- [ ] Confirm the D.C. wording matches her Rule 49 status (e.g., whether she practices under D.C. App. R. 49(c)(8) supervision while her application is pending).
- [ ] Re-enabling the Resources/blog link: confirm the three 2024 posts are still ones she wants public.
- [ ] Update `REVIEWED` in `src/lib/related.ts` to the date of her review.

After merging and deploying:

- [ ] Run `npm run indexnow` to notify Bing and other IndexNow engines.
- [ ] In Google Search Console, request indexing for the new pages (about 10 a day). As of December 2026 Google had crawled only a few pages of the site.
- [ ] Claim the HalalX listing (halalx.org/listing/maheen-haq). It still shows Maheen's previous firm, phone and email.
