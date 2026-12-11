# Suvartha Church Website

A responsive, bilingual (English/Malayalam) static website for The Full Gospel Church of Suvartha, Kadampanad. The logo, text, leadership details and photos come from the church's existing Wix website:
https://aksakunjumon996.wixsite.com/suvarthaka

## Files
- `index.html` – website content and sections, plus SEO metadata (title, description, canonical URL, Open Graph tags, Church structured data)
- `styles.css` – responsive styling
- `script.js` – mobile menu, language switcher (remembered between visits), hero slideshow, contact form, dynamic copyright year
- `news.js` ? the News & Events list (see below)
- `robots.txt` – allows all crawlers and points to the sitemap
- `sitemap.xml` – lists https://suvarthakadampanad.in/ for search engines
- `assets/` – church logo (`logo.svg`, `logo.png`) and all photos, stored locally

`robots.txt` and `sitemap.xml` must be served from the site root (https://suvarthakadampanad.in/robots.txt), next to `index.html`.

## SEO notes
- The page title, meta description and canonical URL are set in `index.html`. The English title and description are repeated in `script.js` (the `meta` object) so the language switcher can restore them – keep both in sync if you change them.
- The church name is spelled സുവാർത്ത in Malayalam. The Malayalam text only appears after the language button is pressed, so the Malayalam name is also in the footer line and in the structured data (`alternateName`) so search engines can read it.
- The link-preview image (`og:image`) is `assets/welcome.jpg`, the group photo.
- After deploying, submit `https://suvarthakadampanad.in/sitemap.xml` in Google Search Console and request indexing of the home page.

## Run locally
Open `index.html` in a browser, or serve the folder (for example `python -m http.server 5500`, or VS Code Live Server) and visit http://localhost:5500.

## Publish free
1. Create a GitHub repository and upload these files, including the `assets/` folder.
2. Create a Cloudflare account and choose Workers & Pages → Create → Pages → Connect to Git.
3. Select the repository. Choose no build command and set the output directory to `/` (or leave the root default as applicable).
4. Deploy and test the generated `pages.dev` URL.

## Important before public launch
- Confirm the church owns or has permission to reuse each photo in `assets/`. The Wix site's home-page banner image was an Adobe Stock preview with a watermark, so it has not been used.
- Confirm each pastor's name, title, phone number and portrait. Names, phone numbers and portraits were matched to the layout of the Wix "Our Leadership" section.
- Confirm worship schedules, address, email and contact number with church leadership. The service times are not on the Wix site.
- The Wix "About Us" text said a few went to the Arabian Peninsula "during the latter half of 1990s", which conflicts with the early-1990s Bahrain gatherings and the 1993 registration, so that phrase was left out. Please confirm the correct period.
- The contact form has no server: it opens the visitor's email app with the message filled in, addressed to the church. Nothing is stored by the site.
- The embedded map is a Google Maps search for the address; check that the pin is in the right place.
- The Wix footer's Facebook/Twitter/YouTube icons pointed to Wix's own pages, so they were not copied. Add the church's real social links if it has any.
- Malayalam wording is a draft translation and should be reviewed by a fluent church representative.

## Adding news and events
Edit `news.js`. Copy one `{ ... }` block, paste it inside the list (separated by a comma) and change the details:
- `date` ? `'YYYY-MM-DD'`. Items dated today or later appear under **Upcoming events** (with a "Today" badge on the day); older items move to **Recent news** automatically (the 6 most recent are shown).
- `title`, `text`, `time`, `place` ? each has an English (`en`) and Malayalam (`ml`) version.
- `link` and `image` are optional. Put photos in `assets/` and use e.g. `image: 'assets/convention.jpg'`.
If the list has no upcoming items, the section shows "No upcoming events right now".
