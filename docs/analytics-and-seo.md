# SEO and analytics setup

The website side is done. This guide covers the parts done in Google's consoles. Create a **new** container, property
and Search Console entry for this site: sharing another site's IDs would mix the two sites' numbers.

## 1. What the site already does

| Item | Where |
|---|---|
| Title, description, robots, Open Graph and Twitter tags | `src/app/layout.tsx` |
| Canonical address and JSON-LD (WebSite, ProfilePage, Person) | `src/app/page.tsx`, `src/lib/site.ts` |
| Tags and JSON-LD for each blog post | `src/app/blog/[slug]/page.tsx` |
| `sitemap.xml` (with project pictures and published posts), `robots.txt` | `src/app/sitemap.ts`, `src/app/robots.ts` |
| Search Console tag, Tag Manager ID | `src/lib/site.ts` |
| Tag Manager and click events | `src/components/Analytics.tsx`, `src/lib/track.ts` |

Tag Manager loads only at the address in `SITE_URL`, so local work and Netlify previews are never counted.
The blog is `noindex` and left out of the sitemap until the first post is published. `/notes` is always `noindex`.

## 2. Google Search Console

1. Add a **URL prefix** property for `https://elavarasandev.netlify.app`.
2. Choose **HTML tag**, copy the `content` value into `GOOGLE_SITE_VERIFICATION`, deploy, then press **Verify**.
   Keep the tag afterwards; removing it un-verifies the property.
3. Submit `sitemap.xml` under **Sitemaps**.
4. Use **URL Inspection** on the home page and request indexing.

## 3. Google Analytics (GA4)

Create a property with a **Web** data stream for the same address and note its `G-` Measurement ID.
It goes into Tag Manager in the next step, never into the site's code; both would count every visit twice.

## 4. Google Tag Manager

Create a **Web** container, put its `GTM-` ID in `GOOGLE_TAG_MANAGER_ID`, and deploy. Then, in the container:

Steps 1, 3 and 4 can be done in one go. In `tag-manager-click-tracking.json` from this folder, replace `G-XXXXXXXXXX`
with your Measurement ID and `GTM-XXXXXXX` with your container ID. Then Admin → **Import Container**, choose that file,
the existing workspace, and **Merge** (never Overwrite, which removes the Google tag). Step 2 is still done by hand.

1. **Variables** (Data Layer Variable, version 2): `page_type`, `button_location`, `link_type`, `project_name`,
   `certificate_name`.
2. **Tag "Google tag"**: Tag ID = the `G-` ID, trigger *Initialization - All Pages*, configuration parameter
   `page_type` = `{{page_type}}`. Create only one of these. It sends the page views.
3. **Trigger** (Custom Event, use regex matching):
   `^(click_email|click_project|click_social|click_resume|click_certificate)$`
4. **Tag "GA4 Event"**: Measurement ID = the `G-` ID, event name `{{Event}}`, the trigger above, and one event
   parameter for each variable.
5. Test with **Preview** on the live site, then **Submit** to publish. Nothing is recorded until it is published.

| Event | When | Parameters |
|---|---|---|
| `click_email` | an email link is clicked, or the address is copied from the command palette | button_location, link_type |
| `click_project` | a project's Google Play, site, code or demo link is opened | project_name, link_type, button_location |
| `click_social` | GitHub, LinkedIn or dev.to is opened | link_type, button_location |
| `click_resume` | the resume is downloaded | link_type, button_location |
| `click_certificate` | a certificate is opened | certificate_name, link_type, button_location |

Every event also carries `page_type` (`home`, `blog` or `notes`). `button_location` is the section's id, or `header`,
`footer`, `intro`, `command_palette` or `terminal`. Links come from `src/constants/constants.ts`, so new projects and
certificates are counted without extra work.

## 5. In Google Analytics afterwards

- Admin → **Custom definitions**: add event-scoped dimensions for the parameters above.
- Admin → **Key events**: mark `click_email` and `click_resume`.
- Admin → **Product links**: link Search Console.

## 6. Cookies

There is no cookie banner. In the EU, EEA, UK and Switzerland analytics runs without cookies, so numbers from there
are less complete. Microsoft Clarity can be added as a tag in Tag Manager later, but it needs consent from visitors in
those countries, so add a banner first.
