// Colour tokens for both themes. Components read them through the styled-components
// theme (which points at these CSS variables), so switching theme needs no re-render.
export const palettes = {
  dark: {
    // the open canvas, and the boxes on it
    "--page": "#0F1C2E",
    "--bg": "#0F1C2E",
    "--surface": "#16263D",
    "--accent": "#8AB8F0",
    // accent used as text/icons/lines; same as --accent on dark, deeper on light for contrast
    "--accent-text": "#8AB8F0",
    "--on-accent": "#0F1C2E",
    "--primary": "#8AB8F0",
    "--on-primary": "#0F1C2E",
    "--heading": "#F1F5F9",
    "--body": "#A0AEC2",
    // solid, so hairlines of neighbouring cells can overlap without getting darker
    "--border": "#27394F",
    "--shadow": "rgba(0, 0, 0, 0.3)",
    // soft shadow under the boxes (light theme only)
    "--lift": "none",
    // background needles at rest
    "--needle": "#2B4059",
    "--graph-empty": "#1D2E45",
    // status colours used as text (API playground, terminal)
    "--ok": "#86EFAC",
    "--warn": "#FCD34D",
    "--bad": "#FCA5A5",
  },
  light: {
    // white throughout; --lift separates the boxes, and the blue is stronger than on dark, where a pale one works
    "--page": "#FAFCFF",
    "--bg": "#FFFFFF",
    "--surface": "#F1F6FD",
    "--accent": "#1F6BD0",
    "--accent-text": "#1A5DB8",
    "--on-accent": "#FFFFFF",
    "--primary": "#1F6BD0",
    "--on-primary": "#FFFFFF",
    "--heading": "#0A1728",
    "--body": "#38475C",
    "--border": "#BCCFE8",
    "--shadow": "rgba(15, 28, 46, 0.14)",
    "--lift": "0 1px 2px rgba(20, 60, 120, 0.06), 0 14px 32px -14px rgba(20, 60, 120, 0.22)",
    "--needle": "#BDD3EF",
    "--graph-empty": "#E1EAF6",
    "--ok": "#15803D",
    "--warn": "#A34A07",
    "--bad": "#B91C1C",
  },
} as const;

export const toCssVars = (palette: Record<string, string>) =>
  Object.entries(palette)
    .map(([name, value]) => `${name}: ${value};`)
    .join("\n");

// Translucent version of a colour (works with CSS variables, unlike appending hex alpha).
export const alpha = (color: string, percent: number) =>
  `color-mix(in srgb, ${color} ${percent}%, transparent)`;
