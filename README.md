# Barcha Global

Next.js App Router and Tailwind CSS website for Barcha Global LLC and its local business division [Territory Growth](https://territorygrowth.dev).

## Run locally

Use Node.js 22 or 24 and npm. From the project folder run

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). For a production check, stop the development server and run `npm run build` followed by `npm start`.

## Editing the site

- [lib/site-data.js](lib/site-data.js) contains contact details, homepage copy, services, project descriptions, founders, FAQs, and legal text. Page introductions and metadata live with their routes in `app/`.
- Each service slug generates a page at `/services/<slug>`. Use the `project` field to reference an existing portfolio image for that page.
- For a new project, save a 1440 × 900 WebP in `public/work/` and add an entry to `projects`. The work page builds filters from `group`. The first four entries appear on the homepage. Keep client names and links out of the descriptions.
- The contact form builds a prefilled email using `siteConfig.email`. Visitors send it in their own email app. The site has no form backend or database.
- The homepage collage and paper textures are in `public/paper/`. Fonts are served from `app/fonts/`. All artwork is local.
- Shared styles live in `app/globals.css`. The cover, portfolio, and interior sections use separate stylesheets in the same directory. Visitors who prefer reduced motion see a static service strip.

## Checks before release

Run a production build. Check the mobile menu, project filters and keyboard navigation, each service detail page, and the email, phone and WhatsApp links. Confirm the verification tag in `app/layout.js` and the generated sitemap still match the domain.
