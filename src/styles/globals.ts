import { createGlobalStyle } from 'styled-components';
import { normalize } from './normalize';
import { palettes, toCssVars } from './colors';

const GlobalStyles = createGlobalStyle`
  ${normalize};

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }
  /* Colour tokens. data-theme is set before paint by the script in app/layout.tsx;
     the media query is the no-JS fallback that follows the system setting. */
  :root,
  :root[data-theme="dark"] {
    ${toCssVars(palettes.dark)}
    color-scheme: dark;
  }
  @media (prefers-color-scheme: light) {
    :root:not([data-theme]) {
      ${toCssVars(palettes.light)}
      color-scheme: light;
    }
  }
  :root[data-theme="light"] {
    ${toCssVars(palettes.light)}
    color-scheme: light;
  }

  /* Corners: boxes, then buttons and fields, then tags */
  :root {
    --radius: 18px;
    --radius-sm: 10px;
    --radius-xs: 7px;
  }

  /* Side padding shared by the header, section titles and cells */
  :root {
    --pad: 32px;
    --wire-gap: 132px;
  }
  @media (max-width: 768px) {
    :root {
      --pad: 26px;
      --wire-gap: 84px;
    }
  }
  @media (max-width: 640px) {
    :root {
      --radius: 14px;
      --pad: 18px;
      --wire-gap: 60px;
    }
  }

  html {
    font-size: 62.5%;
    scroll-behavior: smooth;

  }
  body {
    font-family: ${props => props.theme.fonts.main};
    font-size: 1.6rem;
    background: var(--page);
    color: ${props => props.theme.colors.primary1};
    cursor: default;
    -webkit-font-smoothing: antialiased;

  }
  h1,h2,h3,h4,h5,h6,button {
    font-family: ${props => props.theme.fonts.title};
  }
  a {
    text-decoration: none;
  }
  li{
    list-style: none;
  }

  /* Keep section headings clear of the sticky header when jumping via nav links */
  section[id] {
    scroll-margin-top: 92px;
  }

  /* For screen readers only */
  .visually-hidden {
    position: absolute !important;
    width: 1px !important;
    height: 1px !important;
    padding: 0 !important;
    margin: -1px !important;
    overflow: hidden !important;
    clip: rect(0, 0, 0, 0) !important;
    white-space: nowrap !important;
    border: 0 !important;
  }

  ::selection {
    background: ${props => props.theme.colors.accent1};
    color: ${props => props.theme.colors.onAccent};
  }

  /* One visible focus style for every interactive element (keyboard only) */
  a:focus-visible,
  button:focus-visible,
  [tabindex]:focus-visible {
    outline: 2px solid ${props => props.theme.colors.accentText};
    outline-offset: 3px;
  }

  /* Theme switch (lib/theme.ts): the old theme sits on top and shrinks into the switch.
     The browser's default cross-fade is off, so the two themes never blend. */
  :root.theme-vt::view-transition-old(root),
  :root.theme-vt::view-transition-new(root) {
    animation: none;
    mix-blend-mode: normal;
  }
  :root.theme-vt::view-transition-old(root) {
    z-index: 2;
  }
  :root.theme-vt::view-transition-new(root) {
    z-index: 1;
  }
  /* The switch has its own live layer, so its animation shows while the old page closes in */
  :root.theme-vt::view-transition-old(theme-toggle) {
    display: none;
  }
  :root.theme-vt::view-transition-new(theme-toggle),
  :root.theme-vt::view-transition-group(theme-toggle) {
    animation: none;
  }
  /* Fallback without view transitions: all colours ease over together */
  .theme-fade *,
  .theme-fade *::before,
  .theme-fade *::after {
    transition: background-color 600ms, color 600ms, border-color 600ms, fill 600ms, stroke 600ms,
      box-shadow 600ms !important;
  }
  @keyframes theme-overload {
    0% {
      transform: scale(1);
      box-shadow: 0 0 0 0 color-mix(in srgb, currentColor 0%, transparent);
    }
    45% {
      transform: scale(1.08);
      box-shadow:
        0 0 0 3px color-mix(in srgb, currentColor 22%, transparent),
        0 0 14px 2px color-mix(in srgb, currentColor 25%, transparent);
    }
    66% {
      transform: scale(1.14) rotate(-3deg);
      box-shadow:
        0 0 0 5px color-mix(in srgb, currentColor 30%, transparent),
        0 0 22px 4px color-mix(in srgb, currentColor 38%, transparent);
    }
    72% { transform: scale(1.15) rotate(3deg); }
    78% { transform: scale(1.16) rotate(-2.5deg); }
    84% {
      transform: scale(1.17) rotate(2deg);
      box-shadow:
        0 0 0 6px color-mix(in srgb, currentColor 36%, transparent),
        0 0 26px 6px color-mix(in srgb, currentColor 45%, transparent);
    }
    91% {
      transform: scale(0.9) rotate(0deg);
      box-shadow: 0 0 0 10px color-mix(in srgb, currentColor 18%, transparent);
    }
    100% {
      transform: scale(1);
      box-shadow: 0 0 0 16px color-mix(in srgb, currentColor 0%, transparent);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    html {
      scroll-behavior: auto;
    }
    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }
`;

export default GlobalStyles;
