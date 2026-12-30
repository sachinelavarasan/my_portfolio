"use client";

import { openPalette } from "../CommandPalette/events";
import { TerminalButton } from "./elements";

export const TerminalTile = () => (
  <TerminalButton type="button" onClick={() => openPalette("terminal")} aria-haspopup="dialog">
    <span className="line">
      <i aria-hidden="true">$ </i>whoami
      <b aria-hidden="true" />
    </span>
    <span className="hint">Open the terminal and look around</span>
  </TerminalButton>
);
