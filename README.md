# Ritesh Kubde • Portfolio

## Start here

Open the separate Portfolio.html file to review the site without installing dependencies. It contains the images, fonts, Work page, case studies and résumé. For web hosting use the static export in the deployment archive. The separate HTML preview uses hash navigation and a small local script so that it can work without Next.js.

The production site uses Next.js App Router, React, TypeScript and Tailwind CSS. It has a homepage, a Work archive, six case studies, a custom 404, metadata, Person structured data, a sitemap, robots.txt, local variable fonts, responsive WebP images, an SVG favicon, an Apple touch icon and a social sharing image. No database, credentials, tracking pixel or email service is required. The contact button opens an email app. A second button copies the address.

## Run locally

Extract the source archive into a new directory. Use Node.js 22.18 or later in the 22.x line and npm. Run these commands in the folder containing package.json.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. To test an optimized production build, stop the development server with Ctrl+C and run the following commands.

```sh
npm run build
npm run typecheck
npm start
```

Visit http://127.0.0.1:4173. The preview server binds only to this computer. You can set PORT before npm start to choose another port. Run the build before previewing changes. The out directory contains the finished website. Use an HTTP server to view this directory because the site uses root-relative URLs.

## Deploy

1. Review the résumé, historical results and contact address. The existing Netlify domain is the default for sitemap, canonical URLs and link previews. If the live domain changes, set SITE_URL to the complete new origin before building. The résumé PDF also contains the original portfolio link, which should be updated separately.
2. For a manual static deployment on the existing domain, extract the deployment ZIP. Upload the directory that directly contains index.html, _next, work and images to the root of the chosen site. Test on a staging URL before replacing the live site. Do not upload the source archive or Portfolio.html as the production site.
3. For a source-based deployment, keep the lockfile. Use npm ci, build with npm run build and publish out. Use a static host with directory index support and a custom 404.html. No single-page fallback rewrite is needed.
4. For a different domain, set the environment variable in the hosting dashboard, or use this PowerShell example locally before rebuilding.

```powershell
$env:SITE_URL = "https://your-domain.example"
npm run build
```

5. Verify the production domain with HTTPS, check the four case URLs directly, refresh a case page, inspect the résumé and social preview, then submit /sitemap.xml to your search console. Check real-device performance after deployment.

## Edit the content

| What to change | File or folder |
| --- | --- |
| Email, social URLs, location, résumé path, navigation, SEO title and description | data/content.ts |
| Project order, text, tags, demo URL, GitHub URL and case study sections | projects in data/content.ts |
| Experience, roles, dates and results | experience in data/content.ts |
| How I can help | The Expertise link goes to #services. The first service is selected by default. Edit the solutions array in data/solutions.ts. Give each entry a unique key. Add a matching icon in components/ServiceGuide.tsx. The component falls back to a code icon. |
| Hero, career highlights, skills, career story, education | app/page.tsx |
| Footer, project art, shared buttons | components/Shared.tsx |
| Mobile menu, clipboard and pointer behavior | components/Controls.tsx |
| Navigation easing and wheel movement | components/scroll.mjs for section links, service controls and the standalone file. The web build uses components/SmoothSnapProvider.tsx for Lenis wheel handling. |
| Case layout | app/work/[slug]/page.tsx |
| Colors, typography, layout, motion and breakpoints | app/hero.css, app/globals.css, app/responsive.css, app/finish.css, app/viewport.css and app/services.css |
| Résumé, icons, fonts, image files and share preview | public |
| Metadata and sitemap | data/meta.ts, app/layout.tsx, app/sitemap.ts and app/robots.ts |

### Add a project

Duplicate a project object in the projects array. Give it a unique lowercase hyphenated slug. Supply the role, scope, challenge, decisions, result, image name and an accurate alt description. The image name is the filename without the extension. Add two WebP files to public/images, for example studio.webp at 1600 px wide and studio-sm.webp at 820 px wide. Use a roughly 2.1 to 1 screenshot ratio. Add a background rule such as .art.studio in app/globals.css. The parcel uses an illustration. For other images, ArtDetail in components/Shared.tsx adds optional artwork to the project cards. Update the matching rules in app/finish.css if the source screenshot changes. Include demo and repo only when public. If a project has neither, adjust the contact label in app/work/[slug]/page.tsx for its subject. Homepage cards, both Work archive views, case study routes, next links and the sitemap update when rebuilt.

### Replace other assets

Keep the transparent portrait in public/images/ritesh.webp and ritesh-sm.webp at the existing aspect ratio. Check the crop at phone, tablet and desktop sizes. The large name uses Impact where available and the bundled Big Shoulders font elsewhere. Replace public/Ritesh-Kubde-Resume.pdf with a current public copy. Keep public/share.jpg at 1200 × 630. The preview and PDF are independent assets. The Big Shoulders and Inter license files are included in public/fonts.

Run npm run build after changes. To regenerate a standalone preview, run node scripts/portable.mjs after the build. This writes Portfolio.html to the source directory. The preview script mirrors current controls, so test it again if new interactions are added.

## Before publication

The store is anonymous and the parcel is a custom illustration. Replace it with approved photography or store captures when available. Employment dates use years and the independent venture is labeled current. Verify that it is still active. The 15+ features, three core modules, 8+ rebuilt pages and components, 30% load-time reduction and 20% duplicate CSS reduction are résumé figures. The undefined 35% funnel claim is omitted. The three web applications are portfolio projects. No live ticket, checkout, paid marketing, testimonial or revenue guarantee is implied.

Public contact uses the email shared by both recent résumés plus LinkedIn and GitHub. Phone, street address and WhatsApp are omitted. The site does not claim immediate availability. No live deployment or account changes were made.
