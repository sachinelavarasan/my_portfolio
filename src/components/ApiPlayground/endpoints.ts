export interface Endpoint {
  id: string;
  path: string;
  hint: string;
}

export const BASE = "/api/v1";

export const endpoints: Endpoint[] = [
  { id: "profile", path: "/profile", hint: "Who I am" },
  { id: "experience", path: "/experience", hint: "Where I've worked" },
  { id: "projects", path: "/projects", hint: "Everything I've built" },
  { id: "projects-tag", path: "/projects?tag=typescript", hint: "Filter by tech" },
  { id: "project", path: "/projects/7", hint: "One project" },
  { id: "missing", path: "/projects/404", hint: "Try a 404" },
  { id: "skills", path: "/skills", hint: "My tech stack" },
];
