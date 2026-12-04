# Rights & Rice Foundation (RRF): Website Plan

Client brief: *website_info_rrf.pdf* (Tolbert Innovation Hub intake form).
Target domain: **rrflib.org**. Package: Business Starter. Content updated by RRF staff (training needed).

---

## 1. What the site must do

| Goal (from brief) | How the site delivers it |
|---|---|
| Share who we are and what we do | Clear home story, About page (vision, mission, objective, values, history since 2007) |
| Build credibility with partners & government | Policy-influence timeline, named partners (EU, BMZ, WHH, ILC, RRI, IDI, UN Women, FAO, OSIWA, USAID), downloadable reports |
| Showcase projects and impact | Impact page with figures, policy wins, case stories (New Liberty Gold Mine ICM, land formalisation in Lofa, Nimba & Bong) |
| Attract donors & receive online donations | Donate page: Orange Money, MTN MoMo, card/PayPal, bank transfer for institutions |
| Recruit volunteers and staff | Get Involved page: volunteer form, careers, partnership enquiries |
| Publish news, reports and documents | News & stories, Events, Resources library with filters and PDF downloads |
| Get enquiries | Contact form, WhatsApp button on every page, map, phone and email |

**Audiences, in priority order:** donors & development partners → government & regulators → partner CSOs/NGOs → communities & beneficiaries → volunteers & job seekers → media & public.
Each audience gets a one-click path from the home page ("I want to…" section).

## 2. Sitemap

```
Home
├── About            vision · mission · objective · values · story · approach
├── Team & Board     leadership, staff, board
├── Programmes       Land Governance · Natural Resources · Agriculture & Food Security
│                    + cross-cutting: Women Empowerment · Human Rights · Community Empowerment
├── Impact           numbers · policy influence timeline · case stories · where we work
├── News & Stories   listing + article pages
├── Events
├── Gallery          photo grid with lightbox
├── Resources        reports & publications with filters, PDF downloads
├── Partners         donors, networks, coalitions
├── Get Involved     volunteer · careers · partner with us
├── Donate           Mobile Money (Orange / MTN) · card / PayPal · bank
├── FAQ
└── Contact          form · map · WhatsApp · office address
```
Plus a 404 page, sitemap.xml, robots.txt.

## 3. Design direction: grounded, credible, warm

- **Idea:** *"Rights rooted in the land."* The design draws on the logo (raised fist = rights, rice sack = livelihood) and on Liberia's rice fields: layered field lines, a low sun, earthy paper tones.
- **Colour:** taken from the logo itself
  - Indigo `#291866` (primary, trust, used for headings and dark sections)
  - Harvest gold `#E3B505` (highlight and calls to action, "rice")
  - Rights red `#D7352B` (urgency, used sparingly for donate and advocacy)
  - Warm paper `#FBF7EE` and ink `#17123A` for calm reading
- **Type:** *Fraunces* (warm editorial serif) for headlines, *Inter* for body and UI. Large, confident headings and short paragraphs.
- **Imagery:** RRF's own photos once supplied. Until then, custom SVG illustration (fields, sun, community motifs) and clearly labelled photo slots. No stock photos of other places.
- **UI principles:** generous whitespace, cards with subtle depth, one primary action per section, sticky header with a "Donate" button, scroll-reveal motion that respects *reduced motion*.

## 4. Quality bar

- **Fast on Liberian mobile networks:** no framework; plain HTML, one CSS file and one small JS file; SVG instead of heavy images; lazy-loaded media. Target: under 150 KB per page before photos, Lighthouse 95+.
- **Mobile-first:** most visitors will be on phones. Thumb-friendly navigation, a floating WhatsApp button, tap-to-call.
- **Accessible:** WCAG 2.1 AA contrast, semantic landmarks, skip link, keyboard-friendly menu and accordion, alt text, focus styles.
- **SEO and sharing:** unique titles and descriptions, Open Graph tags, schema.org `NGO` structured data, sitemap.
- **Easy to update:** all text lives in plain `content/*.json` files (programmes, news, events, team, reports, partners, FAQ). Staff edit one file and rebuild. A visual editor (Decap CMS) can be added in phase 2.

## 5. Technical approach

- A small, dependency-free Node build (`npm run build`) puts shared header and footer templates and the content files together into static HTML in `dist/`.
- Hosting: any static host (Netlify / Cloudflare Pages / GitHub Pages / cPanel). Cheap, secure, nothing to hack or patch.
- Forms: posted to a form service (Formspree / Netlify Forms), with the endpoint set once in `content/site.json`. Until it is set, forms fall back to opening an email to `rightsrice@gmail.com`.
- Donations: Mobile Money numbers and instructions are shown on the page (Orange Money / MTN MoMo merchant codes to be supplied). The card / PayPal button links to RRF's PayPal or Flutterwave link once created.

## 6. Build phases

1. **Foundation:** design system (tokens, type, components), layout, navigation, footer, build script
2. **Core pages:** Home, About, Programmes, Impact, Partners, Contact
3. **Engagement:** Donate, Get Involved, News, Events, Gallery, Resources, Team, FAQ
4. **Polish:** motion, accessibility pass, SEO, 404, responsive QA on phone, tablet and desktop
5. **Launch (with RRF):** real photos, team list, reports (PDFs), Mobile Money codes, domain `rrflib.org`, professional email, staff training

## 7. Content still needed from RRF

- [ ] High-resolution logo (PNG/SVG); the current file is 415×106 JPG
- [ ] Photos of field work, communities, team and office
- [ ] Staff and board list with titles and photos
- [ ] Reports and publications (PDF)
- [ ] Orange Money / MTN MoMo merchant numbers, bank details, PayPal or Flutterwave link
- [ ] Real news items and upcoming events (sample entries are marked in `content/`)
- [ ] Facebook page URL, plus any other social channels
- [ ] Confirm: should "Multiple languages" mean a French version for regional partners?

## 8. Notes on the brief (corrected in the site copy)

- The brief puts the vision and mission in each other's fields. The site uses the vision **"An equitable society characterised by the rule of law and equal opportunities for all"** and the mission **"To promote social, economic and political rights…"**.
- "RFF" is corrected to **RRF**, "Wilt Hunger Hilfe" to **Welthungerhilfe**, and "MBZ" to **BMZ** (German Federal Ministry for Economic Cooperation and Development).
