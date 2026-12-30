export interface Profile {
  name: string;
  role: string;
  // Hero headline: "start <what they build> end"
  headline: { start: string; end: string };
  tagline: string;
  about: string;
  // What they build: headline is the wording used in the hero, value is what they build it with
  builds: { label: string; headline: string; value: string }[];
  facts: { label: string; value: string }[];
  email: string;
  resume: string;
  socials: { github: string; linkedin: string; devto: string };
}

export interface Highlight {
  value: string;
  label: string;
  href?: string;
}

export interface NavItem {
  id: string;
  label: string;
  inBar?: boolean; // also shown in the wide navbar
}

// A framed screenshot (transparent webp) shown on a gradient; "banner" fills the whole area
export interface ProjectCover {
  src: string;
  width: number;
  height: number;
  kind: "phones" | "phone" | "browser" | "device" | "banner";
  from: string;
  to: string;
}

export interface Project {
  title: string;
  description: string;
  cover: ProjectCover;
  tags: string[];
  source?: string;
  id: number;
  type: string;
  live?: string;
  demo?: string;
  apiSource?: string;
  playStore?: string;
  badge?: string;
  featured?: boolean;
  summary?: string;
}

export interface Skill {
  name: string;
  image: string;
  // Single-colour logos: "dark" ones are flipped on the dark theme, "light" ones on the light theme
  tone?: "dark" | "light";
}

export interface SkillGroup {
  category: string;
  skills: Skill[];
}

export interface Theme {
  fonts: {
    title: string;
    main: string;
    mono: string;
  };
  colors: {
    primary1: string;
    background1: string;
    accent1: string;
    accentText: string;
    accentHover: string;
    onAccent: string;
    button: string;
    background2: string;
    text: string;
    textSubtle: string;
    cardBg: string;
    cardBorder: string;
    border: string;
    shadow: string;
  };
  breakpoints: {
    sm: string;
    md: string;
    lg: string;
    xl: string;
  };
}

export interface Experience {
  title: string;
  company: string;
  location: string;
  period: string;
  description: string[];
}

export interface Achievement {
  id: number;
  icon: "trophy" | "medal" | "calendar-check";
  title: string;
  meta?: string;
  description: string;
}

export interface Stat {
  id: number;
  number: string;
  label: string;
}

export interface Certification {
  id: number;
  title: string;
  issuer: string;
  date: string;
  description?: string;
  link?: string;
};

// A blog post (content/blog/*.md)
export interface Post {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  draft: boolean;
  minutes: number;
}

// Hidden study notes (src/app/notes/notes.json)
export interface Note {
  slug: string;
  title: string;
  description: string;
  added: string; // YYYY-MM-DD
}
