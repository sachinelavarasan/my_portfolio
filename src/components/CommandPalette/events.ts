const OPEN_EVENT = "palette:open";

export type PaletteMode = "list" | "terminal";

// Lets any component open the palette without sharing state with it.
export const openPalette = (mode: PaletteMode = "list") =>
  window.dispatchEvent(new CustomEvent<PaletteMode>(OPEN_EVENT, { detail: mode }));

export const onOpenPalette = (listener: (mode: PaletteMode) => void) => {
  const handler = (e: Event) => listener((e as CustomEvent<PaletteMode>).detail);
  window.addEventListener(OPEN_EVENT, handler);
  return () => window.removeEventListener(OPEN_EVENT, handler);
};
