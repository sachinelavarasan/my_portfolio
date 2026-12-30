import {
  achievements,
  certifications,
  experiences,
  profile,
  projects,
  skillGroups,
} from "../../constants/constants";

export interface CommandResult {
  lines: string[];
  // Side effect for the terminal component to carry out
  effect?: { type: "clear" | "exit" | "theme" } | { type: "open"; url: string };
}

const slugOf = (title: string) =>
  title
    .split(" – ")[0]
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const files: Record<string, () => string[]> = {
  about: () => [profile.about, "", ...[...profile.builds, ...profile.facts].map((f) => `${f.label}: ${f.value}`)],
  experience: () =>
    experiences.flatMap((e, i) => [
      ...(i ? [""] : []),
      `${e.title} @ ${e.company}`,
      `${e.period} · ${e.location}`,
      ...e.description.map((d) => `  - ${d}`),
    ]),
  projects: () => projects.map((p) => `${slugOf(p.title)}: ${p.tags.slice(0, 3).join(", ")}`),
  skills: () => skillGroups.map((g) => `${g.category}: ${g.skills.map((s) => s.name).join(", ")}`),
  achievements: () => [
    ...achievements.map((a) => `${a.title}${a.meta ? ` (${a.meta})` : ""}`),
    ...certifications.map((c) => `${c.title} certificate (${c.issuer}, ${c.date})`),
  ],
  contact: () => [
    `email     ${profile.email}`,
    `linkedin  ${profile.socials.linkedin}`,
    `github    ${profile.socials.github}`,
  ],
};

const HELP = [
  "whoami            who is this?",
  "ls                list sections",
  "ls projects       list projects",
  "cat <section>     read a section, e.g. cat experience",
  "open <project>    open a project, e.g. open kanakkukit",
  "theme             switch light/dark",
  "clear             clear the screen",
  "exit              back to the command list",
  "",
  "Some commands aren't listed. Try your luck with sudo.",
];

const findProject = (query: string) =>
  projects.find((p) => slugOf(p.title) === query) ??
  projects.find((p) => query.length > 2 && slugOf(p.title).startsWith(query));

export const runCommand = (input: string): CommandResult => {
  const [command = "", ...args] = input.trim().toLowerCase().split(/\s+/);
  const arg = args.join("-").replace(/\/$/, "");

  switch (command) {
    case "":
      return { lines: [] };
    case "help":
      return { lines: HELP };
    case "whoami":
      return { lines: [profile.name, profile.tagline] };
    case "ls":
      if (!arg) return { lines: [Object.keys(files).join("  ")] };
      if (arg === "projects") return { lines: files.projects() };
      return { lines: [`ls: ${arg}: no such directory`] };
    case "cat":
      if (!arg) return { lines: ["usage: cat <section>"] };
      return Object.hasOwn(files, arg)
        ? { lines: files[arg]() }
        : { lines: [`cat: ${arg}: no such file. Try: ls`] };
    case "open": {
      if (!arg) return { lines: ["usage: open <project>"] };
      const project = findProject(arg);
      const url = project?.playStore ?? project?.live ?? project?.source;
      if (!project || !url) return { lines: [`open: ${arg}: not found. Try: ls projects`] };
      return {
        lines: [`Opening ${project.title}...`],
        effect: { type: "open", url },
      };
    }
    case "theme":
      return { lines: ["Theme switched."], effect: { type: "theme" } };
    case "clear":
      return { lines: [], effect: { type: "clear" } };
    case "exit":
      return { lines: [], effect: { type: "exit" } };
    case "sudo":
      if (arg === "hire-me")
        return {
          lines: ["[sudo] permission granted.", "Excellent decision. Opening your email client..."],
          effect: {
            type: "open",
            url: `mailto:${profile.email}?subject=${encodeURIComponent("Let's work together")}`,
          },
        };
      if (arg.startsWith("rm")) return { lines: ["Nice try. This portfolio has backups."] };
      return { lines: ["Permission denied. Did you mean: sudo hire-me"] };
    case "coffee":
      return { lines: ["418 I'm a teapot"] };
    default:
      return { lines: [`${command}: command not found. Type help for the list.`] };
  }
};
