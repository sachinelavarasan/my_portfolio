import { profile } from "../constants/constants";

export const SITE_URL = "https://elavarasandev.netlify.app";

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
};
