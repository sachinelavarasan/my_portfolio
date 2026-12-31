import { certifications, profile, projects } from "../constants/constants";

// Events go to window.dataLayer, and Google Tag Manager passes them on to Google Analytics. Without
// Tag Manager they go nowhere. Never put personal details in an event.
type Params = Partial<Record<"button_location" | "link_type" | "project_name" | "certificate_name", string>>;

// Tag Manager remembers every value until it is overwritten, so each event clears the others first.
const EMPTY = { button_location: undefined, link_type: undefined, project_name: undefined, certificate_name: undefined };

const pageType = () => (location.pathname === "/" ? "home" : location.pathname.split("/")[1]);

export const track = (event: string, params: Params) => {
  const w = window as unknown as { dataLayer?: object[] };
  (w.dataLayer ??= []).push({ ...EMPTY, ...params, page_type: pageType(), event });
};

// Every address worth counting, and the event it sends.
const links = new Map<string, [event: string, params: Params]>();
for (const [name, url] of Object.entries(profile.socials)) links.set(url, ["click_social", { link_type: name }]);
for (const { title, playStore, live, source, apiSource, demo } of projects) {
  const urls = { play_store: playStore, live, source_code: source, api_code: apiSource, demo_video: demo };
  for (const [link_type, url] of Object.entries(urls)) {
    if (url) links.set(url, ["click_project", { project_name: title, link_type }]);
  }
}
for (const { title, link } of certifications) {
  if (link) links.set(link, ["click_certificate", { certificate_name: title, link_type: "certificate" }]);
}
links.set(profile.resume, ["click_resume", { link_type: "resume" }]);

// Used for links on the page, and for those opened from the command palette and terminal.
export const trackLink = (url: string, button_location: string) => {
  if (url.startsWith("mailto:")) return track("click_email", { button_location, link_type: "email" });
  const match = links.get(url);
  if (match) track(match[0], { button_location, ...match[1] });
};
