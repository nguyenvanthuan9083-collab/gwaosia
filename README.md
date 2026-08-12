# G Waosia Studio Website

The official website of **G Waosia Studio** — a digital &amp; mobile studio crafting casual games, everyday utility apps, and the G Waosia Manager mobile management application. Published on Google Play and the Apple App Store.

🌐 **Live:** https://gwaosia.com

## Tech stack

- **HTML5** semantic markup (no JS framework runtime — pure, fast static pages)
- **CSS3** with custom properties, modern grid/flex, and rich keyframe animations
- **Vanilla ES2020** JavaScript for navigation, scroll-reveal, parallax, counters
- **SVG** for all logos, icons, and animal mascots
- **PNG** for large hero illustrations (generated)
- **JSON-LD** structured data (Organization, Service, PrivacyPolicy, WebSite, ContactPage)
- **Open Graph** + **Twitter Card** social metadata
- Full **hreflang** + canonical for international SEO
- WCAG 2.2 AA accessibility, `prefers-reduced-motion` respected

## Pages

| Path | Purpose |
|------|---------|
| `index.html` | Home — hero, animal team, services preview, management app showcase, stats, process, CTA |
| `services.html` | Six core services (games, utility apps, publishing, monetization, management app, design) |
| `contact.html` | Contact form, info cards, FAQ |
| `privacy.html` | Comprehensive privacy policy — GDPR, CCPA/CPRA, COPPA, LGPD, PIPL, UK AADC, age thresholds, all 14 ad networks, app store rules |
| `terms.html` | Terms of service — age, app store terms, IAP refunds, ad platform terms, country-specific clauses |
| `404.html` | Custom not-found page |

## Directory layout

```
.
├── index.html
├── services.html
├── contact.html
├── privacy.html
├── terms.html
├── 404.html
├── CNAME                  # gwaosia.com
├── app-ads.txt            # Authorized ad sellers (14 networks)
├── robots.txt
├── sitemap.xml
├── humans.txt
├── .well-known/
│   └── security.txt
├── css/
│   └── main.css           # Single design system stylesheet
├── js/
│   └── main.js            # Nav, scroll-reveal, parallax, counters, form
└── images/
    ├── logo.svg
    ├── logo-mark.svg
    ├── hero/              # Generated hero PNGs
    ├── icons/             # UI icons (SVG)
    └── animals/           # Mascots + decorative illustrations (SVG)
```

## Deployment

Hosted on **GitHub Pages** with the custom domain `gwaosia.com`. HTTPS is enforced.

## Contact

📧 nguyenvanthuan9083@icloud.com
