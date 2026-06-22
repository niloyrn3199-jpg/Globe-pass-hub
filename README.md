# GlobePassHub – Canada eTA Application Service (Google Ads Compliance Build)

A Next.js 14 website for **OpenGov Services LLC** providing optional, third-party assistance with Canada eTA applications.

This build has been hardened for compliance with Google Ads' **"Government Documents and Services"** policy and the **"Compromised Sites"** policy. **No marketing copy, hero text, FAQ items, testimonials, or layout/design has been removed or rewritten.** Every change is *additive* — disclaimers, disclosures, transparency notices, and new policy pages were layered on top of the existing site.

## Tech Stack

- **Framework**: Next.js 16.1.1 (App Router)
- **Language**: TypeScript 5.5
- **Styling**: TailwindCSS 3.4
- **Icons**: Lucide React

## Getting Started

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # Production build
npm run start        # Run production build
```

## Routes

| Route | Type | Notes |
|---|---|---|
| `/` | Home | Original hero/FAQ/testimonials preserved + amber disclaimer callout + new "Government Affiliation" disclosure section + stats footnote |
| `/canada-eta-application` | 4-step form | Disclaimer banner at top, fee-breakdown box near processing options, "includes CAD $7.00 govt. fee" labels on each price, mandatory acknowledgement checkbox in Step 4, sidebar disclosure card |
| `/about` | **NEW** | About Us — explicitly clarifies private LLC status and non-affiliation |
| `/contact` | **NEW** | Contact form + direct contact info + routing notice for government inquiries |
| `/disclaimer` | **NEW** | Comprehensive disclaimer page (11 sections) |
| `/accessibility` | **NEW** | WCAG 2.1 AA Accessibility Statement |
| `/legal-notice` | Updated | Now includes explicit disambiguation of the "OpenGov" name |
| `/privacy-policy` | Updated | GDPR + CCPA compliant (13 sections) |
| `/terms-and-conditions` | Updated | 19 sections, includes refund/dispute terms |
| `/refund-policy` | Updated | Separates government fee vs service fee refund logic |
| `/cookie-policy` | Updated | Aligned with the new cookie consent banner |
| `/thank-you` | Updated | Adds bottom disclaimer block + canada.ca link |
| `/_not-found` | Updated | Adds disclaimer link in footer of 404 |

## Compliance Additions At a Glance

### Sitewide (visible on every page)
1. **Top disclaimer banner** (`<DisclaimerBanner />`, amber, sticky-feel) — declares non-affiliation + canada.ca link
2. **Header disclosure tagline** — "A private service of OpenGov Services LLC" next to the logo on desktop
3. **Footer disclaimer block** — prominent amber notice with full not-affiliated language + fee breakdown + official site link
4. **Footer entity disambiguation** — explicit paragraph clarifying "OpenGov Services LLC" is a private commercial entity
5. **Cookie consent banner** (`<CookieConsent />`) — Accept All / Reject Non-Essential / Customize, with 4 categories (Strictly Necessary / Analytics / Functional / Marketing). Stores consent in a first-party cookie (12-month max-age).
6. **Enhanced JSON-LD schema** — adds `legalName`, `disambiguatingDescription`, `areaServed`, `serviceType` so search engines understand the entity is a private service provider, not a government agency.

### Homepage additions
- Hero disclaimer escalated from `text-xs text-gray-500` to a visible amber callout box (same text, just made readable)
- New "Government Affiliation & Official Site Disclosure" section between Hero and How It Works
- "99% Success Rate" stat now has a substantiation footnote
- Testimonial block now has an "individual results vary" disclaimer
- CTA block now mentions applying directly via canada.ca for the $7 fee
- Two new compliance FAQ items: "Are you affiliated with the Government of Canada?" and "Can I apply directly through the Government of Canada instead?"

### Application form additions
- Top-of-page disclaimer banner
- Pricing transparency box explaining the **CAD $7.00 government fee + service fee** breakdown
- Each processing tier now shows `includes CAD $7.00 govt. fee` directly under the price
- Step 4 review now contains a **required acknowledgement checkbox** — the form will not submit without it
- Sidebar callout reminding users they can apply directly at canada.ca
- Footer note links to all four key policies (Terms / Privacy / Refund / Disclaimer)

## What This Addresses (Google Ads Policy)

| Policy concern | Mitigation |
|---|---|
| Misleading users into thinking the site is a government service | Sitewide amber non-affiliation banners; new Disclaimer page; Legal Notice disambiguation; required acknowledgement checkbox before submission |
| Hiding total cost / not disclosing the government portion of the fee | Fee-breakdown box on the form; per-option `"includes CAD $7.00 govt. fee"` labels; explicit breakdown on the review step and on the thank-you page |
| Not directing users to the official government channel | Direct, target=`_blank` link to `canada.ca/en/immigration-refugees-citizenship/services/visit-canada/eta/apply.html` from the banner, footer, homepage, application page, contact page, thank-you page, and 404 page |
| Privacy / data handling concerns | Comprehensive 13-section GDPR/CCPA-compliant Privacy Policy + Cookie Policy + functioning Cookie Consent banner |
| Refund disputes | Dedicated Refund Policy that separates the (non-refundable, government-paid) CAD $7 portion from the (refundable, service) portion |
| Accessibility | New WCAG 2.1 AA Accessibility Statement page |

## What Was NOT Changed (per your instructions)

- Hero copy ("Travel made simple", etc.)
- "99% Success Rate" claim (kept verbatim, added substantiation note)
- Existing FAQ items (kept verbatim, only added 2 new ones)
- Testimonials
- "How It Works" wording (including the "Step 3: Receive Your Visa" copy)
- Visual design tokens (colors, fonts, layout)
- Form fields, processing speed names, prices ($49.99 / $79.99 / $99.99)
- The "OpenGov Services LLC" legal name (disambiguated in copy rather than renamed)

## Action Items For You (Outside the Codebase)

1. **Submit the Google Ads "Government Documents and Services" exclusion application** — see https://support.google.com/adspolicy/answer/6362520. Even with this build, Google requires advertisers in this category to be pre-certified.
2. **Compromised Sites flag** — re-scan the live deployment with Google Search Console + a malware scanner (e.g., Sucuri SiteCheck). The "Compromised Site" flag is usually about injected scripts / unauthorized iframes, not policy text. Ensure no third-party tags are loading from unfamiliar domains, and that the build isn't pulling in any compromised dependencies.
3. **Consider, eventually**, renaming the legal entity from "OpenGov Services LLC". The word "Gov" in the name is a recurring red flag for ad reviewers regardless of how thoroughly it's disambiguated. Not done in this build because you said don't change content; flagging it as long-term advice.
4. After deploying, **re-submit the ads for review** referencing the new policy pages and the disclaimer-first homepage.
