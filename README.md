# Dyvona

Dyvona is an independent software studio focused on designing and building useful websites, web applications, and MVPs.

## What we build

- **Websites:** responsive landing pages, portfolios, and multi-page business websites.
- **Web applications:** full-stack experiences, dashboards, user flows, and database-backed tools.
- **MVPs and custom software:** focused first versions that validate a workflow before it grows in complexity.
- **Product iteration:** testing, refining, and extending existing web products within an agreed scope.

We confirm requirements, deliverables, dependencies, pricing, and timeline before development begins. Listed website prices are indicative starting prices; final quotes depend on scope and complexity. Hosting, domains, paid APIs, and ongoing support are agreed separately.

## Interactive industry demos

The live demo catalog is maintained in `src/demos.json`. It includes corporate, real estate, restaurant, healthcare, CRM, education, ecommerce, and event-booking examples. These are fictional or independent projects, not customer case studies. Add only verified public URLs and authentic browser captures, optimized as JPGs in `public/projects/`.

## Studio products

- [WanderSite](https://practice-project-p5ge.onrender.com/listings) — travel discovery, saved stays and shared itinerary planning.
- [Manhwa Flow](https://mahnwa-flow.onrender.com/) — illustrated storytelling and animated video production.
- [CodeMeet](https://codemeet.dyvona.in/) — collaborative coding and video meetings.

These are product projects, not customer testimonials or claims of client results.

## Website

Responsive React/Vite landing site for [dyvona.in](https://dyvona.in/).

## Local development

```bash
npm ci
npm run dev
```

## Production build

```bash
npm test
npm run build
npm run preview
```

Deploy to Vercel with build command `npm run build` and output directory `dist`. The custom domain is configured through Vercel and the registrar's DNS settings.

## Pricing

`src/pricing.mjs` is the source for INR starting estimates and the dated ECB conversion snapshot. Each of the three services has Essential, Expanded, and Advanced options. Conversion is for comparison only and does not replace a written quote.

## Verification

See [portfolio release evidence](docs/portfolio-release.md), [the phone usability release](docs/mobile-release.md), [the content refresh](docs/content-refresh.md), [the twelve-pass and 3D release](docs/refinement-and-3d.md), [the design playbook](docs/design-playbook.md), and [the visual release](docs/design-release.md).

## SEO

The site includes page metadata, a canonical URL, robots.txt, sitemap.xml, and structured organization data. Keep metadata aligned with current software-development services and verify it whenever the positioning changes.
