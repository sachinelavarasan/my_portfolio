export interface Endpoint {
  id: string;
  method: "GET" | "POST";
  path: string;
  hint: string;
}

export const BASE = "/api/v1";

export const endpoints: Endpoint[] = [
  { id: "profile", method: "GET", path: "/profile", hint: "Who I am" },
  { id: "experience", method: "GET", path: "/experience", hint: "Where I've worked" },
  { id: "projects", method: "GET", path: "/projects", hint: "Everything I've built" },
  { id: "projects-tag", method: "GET", path: "/projects?tag=typescript", hint: "Filter by tech" },
  { id: "project", method: "GET", path: "/projects/7", hint: "One project" },
  { id: "missing", method: "GET", path: "/projects/404", hint: "Try a 404" },
  { id: "skills", method: "GET", path: "/skills", hint: "My tech stack" },
  { id: "contact", method: "POST", path: "/contact", hint: "Send me a message" },
];
