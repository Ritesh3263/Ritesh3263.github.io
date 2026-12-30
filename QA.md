# Portfolio review and test record

## Production build

Next.js 16.5.3 generated static HTML with React, TypeScript, Tailwind and local assets. Both the production build and a separate no-emit TypeScript check passed on Node 22.18.0. The website requires no live application server. The export is approximately 1.84 MB across all files before transport compression. This is not a page-load measurement.

## Checks performed across development and the final review

| Area | Result |
| --- | --- |
| Responsive layout | Browser width checks at 320, 360, 375, 390, 430, 768, 820, 851, 960, 1024, 1280, 1440 and 1920 CSS pixels. No horizontal overflow on the homepage. |
| Visual inspection | Compared the hero with the original concept at 1280 × 800 and the supplied screenshot at 1191 × 740. Checked the two-line heading, orange panel, portrait overlap, statistics and phone layout. |
| Navigation | Verified Expertise, Experience, Let’s talk and View work destinations. Section links use the current bar height plus 12 to 20 px of clearance. Tested the Experience link in the mobile menu of the standalone file. Earlier checks followed the store, Green Bus, AI Travel Buddy and Sneak Hype case studies. |
| Keyboard and disclosure | Opened the phone menu and closed it with Escape. Focus returned to the opener. Expanded Shopify services and confirmed the previous item closed. Reduced motion disables decorative animation, section easing and wheel smoothing. |
| Motion and fit | Removed overlapping sticky cards. Checked the hero, featured project, Expertise and contact area at 18 viewport sizes including portrait and landscape phones, tablets, short laptops and desktop. Work, Expertise, Experience, Contact and Back to top were exercised in the browser. A separate simulated event test covered easing, duration, wheel input accumulation, interruptions, precision scroll and zoom bypass, and reduced motion. |
| Contact | Copy email produced confirmation. Inspected mailto and social destinations. No message was sent. Opening a configured email client was not tested. |
| Résumé | Download event confirmed in the browser. Verified the file responds and parses as a one-page PDF. Rendered the document and inspected the layout. |
| Link and SEO check | Checked 177 internal references across five pages. The crawler found no missing targets, assets or fragment IDs. Verified five canonical URLs, page descriptions, the shared social image, one H1 per page, Person JSON-LD, image alt attributes, SVG parsing and robots/sitemap responses. |
| Accessibility | A separate local copy ran axe-core rules tagged WCAG A and AA through WCAG 2.2 on the homepage and four project pages, plus the mobile homepage. The review flagged contrast loss during an entrance animation. Removed the fade on headings and service links, then repeated the checks. No automatic violations were returned on the final run. The color-contrast rule needs manual review over gradients and images. |
| Portable file | Tested the generated single-page preview via local HTTP, including the Green Bus link and return to work. Browser policy prevented a direct file URL test. |

## Review by audience

- A recruiter can reach the résumé from the hero and see delivery scope in the experience section. The current employer field on GitHub may need an update.
- A business owner sees an e-commerce case first and can open a relevant service example or contact Ritesh directly. Actual store images and a defined campaign metric would strengthen this story.
- The design pairs an orange portrait panel with a cream introduction and career highlights. On phones, the introduction follows the photograph. Project cards switch to image-first layouts on small screens. The mobile menu is a native modal dialog.
- Project data, links, services and work history are typed and separate from the layout. The export includes reusable routes with no API keys or lead storage. The primary photo uses responsive WebP variants with high fetch priority. Below-fold images load lazily.

## Limits

Long sections, including the full career timeline, continue below the fold at small sizes. Actual wheel and touch feel may vary by device. Lighthouse was unable to connect to Chrome in this environment. No Lighthouse score, production field data, Core Web Vitals pass or WCAG certification is claimed. Color contrast on image backgrounds, full screen-reader interaction, physical iOS and Android hardware, Firefox and Safari remain to be independently checked. The demo landing pages opened during discovery. No third-party payments, complete bookings, generated trips, private LinkedIn information or email delivery were tested. Run final hosting and performance checks after deployment.
