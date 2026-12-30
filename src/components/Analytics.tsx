import Script from "next/script";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

// EEA, UK and Switzerland: Google Analytics may not store cookies there without consent, and the
// site doesn't ask for it, so storage stays off in these places. Ad features are off everywhere.
const NO_COOKIES = [
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT", "LV",
  "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE", "IS", "LI", "NO", "GB", "CH",
];

// Google Analytics. Only in production builds that have NEXT_PUBLIC_GA_ID, and only once the
// browser is idle, so it never slows the first load.
export const Analytics = () => {
  if (!GA_ID || process.env.NODE_ENV !== "production") return null;
  const ads = { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" };
  const setup = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}
gtag("consent","default",${JSON.stringify({ ...ads, analytics_storage: "granted" })});
gtag("consent","default",${JSON.stringify({ ...ads, analytics_storage: "denied", region: NO_COOKIES })});
gtag("js",new Date());gtag("config",${JSON.stringify(GA_ID)});`;
  return (
    <>
      <Script id="ga-setup" strategy="lazyOnload" dangerouslySetInnerHTML={{ __html: setup }} />
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="lazyOnload" />
    </>
  );
};
