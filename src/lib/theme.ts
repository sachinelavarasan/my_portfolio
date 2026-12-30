import { prefersReducedMotion } from "./motion";

export type ThemeName = "light" | "dark";

const STORAGE_KEY = "theme";
// Fired on window whenever the theme changes, so every control stays in sync.
export const THEME_EVENT = "themechange";

export const readTheme = (): ThemeName =>
  document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";

export const hasSavedTheme = () => {
  try {
    return !!localStorage.getItem(STORAGE_KEY);
  } catch {
    return false;
  }
};

export const applyTheme = (theme: ThemeName) => {
  document.documentElement.setAttribute("data-theme", theme);
  window.dispatchEvent(new Event(THEME_EVENT));
};

// "Absorb" transition, the same as in the KanakkuKit web app: the old theme shrinks into the
// switch and uncovers the new one. The matching CSS is in styles/globals.ts.
const DURATION = 600;
const EASING = "cubic-bezier(0.65, 0, 0.35, 1)";
let runs = 0;

const runTransition = (apply: () => void, origin?: { x: number; y: number }) => {
  if (prefersReducedMotion()) return apply();

  const root = document.documentElement;
  // Only the latest run may clean up, so a quick second click keeps its own styles.
  const run = ++runs;
  const cleanUp = (className: string) => {
    if (run === runs) root.classList.remove(className);
  };

  if (!document.startViewTransition) {
    root.classList.add("theme-fade");
    apply();
    window.setTimeout(() => cleanUp("theme-fade"), DURATION + 50);
    return;
  }

  // No origin (command palette, terminal): close onto the middle of the screen.
  const x = origin?.x ?? window.innerWidth / 2;
  const y = origin?.y ?? window.innerHeight / 2;
  const radius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );

  root.classList.add("theme-vt");
  const transition = document.startViewTransition(apply);
  transition.ready
    .then(() => {
      root.animate(
        { clipPath: [`circle(${radius}px at ${x}px ${y}px)`, `circle(0px at ${x}px ${y}px)`] },
        {
          duration: DURATION,
          easing: EASING,
          fill: "forwards", // hold the closed circle so the old page can't flash back
          pseudoElement: "::view-transition-old(root)",
        }
      );
    })
    .catch(() => {}); // skipped (e.g. hidden tab or a second click); the theme still changed
  transition.finished.catch(() => {}).finally(() => cleanUp("theme-vt"));
};

// Switches theme and remembers it. `origin` is the point the old theme is absorbed into.
export const toggleTheme = (origin?: { x: number; y: number }) => {
  const next: ThemeName = readTheme() === "light" ? "dark" : "light";
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {}
  runTransition(() => applyTheme(next), origin);
};

// The switch swells, glows and pops while it absorbs the old theme.
export const playOverload = (el: HTMLElement) => {
  el.classList.remove("charging");
  void el.offsetWidth; // restart the animation on a quick second click
  el.classList.add("charging");
  el.addEventListener("animationend", () => el.classList.remove("charging"), { once: true });
};
