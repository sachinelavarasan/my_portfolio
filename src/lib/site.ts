import { experiences, profile, skillGroups } from "../constants/constants";

export const SITE_URL = "https://elavarasandev.netlify.app";

// Set-up steps for both: docs/analytics-and-seo.md

// Google Tag Manager container, like "GTM-XXXXXXX". Google Analytics is added inside it, not here.
// Nothing loads while this is empty.
export const GOOGLE_TAG_MANAGER_ID = "GTM-KKXXJSNG";

// Google Search Console: the content="…" part of its "HTML tag". No tag is added while this is empty.
export const GOOGLE_SITE_VERIFICATION = "ddsLKV1Ri1lvgK6DomkJbbo6efF8pNCChrQo2kyejE0";

// Structured data for search engines: who this site is about.
export const person = {
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: profile.name,
  jobTitle: profile.role,
  description: profile.tagline,
  url: SITE_URL,
  image: `${SITE_URL}/og-image.png`,
  sameAs: Object.values(profile.socials),
  worksFor: { "@type": "Organization", name: experiences[0].company },
  knowsAbout: skillGroups.flatMap((group) => group.skills.map((skill) => skill.name)),
};
