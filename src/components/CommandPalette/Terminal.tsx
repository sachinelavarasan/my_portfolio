'use client';

import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from "react";

import { toggleTheme } from "../../lib/theme";
import { trackLink } from "../../lib/track";
import { runCommand } from "./commands";
import { Prompt, Screen, ScreenLine, TerminalForm } from "./elements";

interface Line {
  text: string;
  isInput?: boolean;
}

const WELCOME: Line[] = [{ text: "Welcome to ~/elavarasan. Type help to get started." }];

export const Terminal = ({ onExit }: { onExit: () => void }) => {
  const [lines, setLines] = useState<Line[]>(WELCOME);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [cursor, setCursor] = useState(0);
  const screenRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => inputRef.current?.focus(), []);
  useEffect(() => {
    const el = screenRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const { lines: output, effect } = runCommand(input);
    const entry = input.trim();
    if (entry) {
      setHistory([...history, entry]);
      setCursor(history.length + 1);
    }
    setInput("");
    setLines(
      effect?.type === "clear"
        ? []
        : [...lines, { text: input, isInput: true }, ...output.map((text) => ({ text }))]
    );
    if (effect?.type === "exit") onExit();
    if (effect?.type === "theme") toggleTheme();
    if (effect?.type === "open") {
      trackLink(effect.url, "terminal");
      if (effect.url.startsWith("mailto:")) window.location.href = effect.url;
      else window.open(effect.url, "_blank", "noopener,noreferrer");
    }
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
    e.preventDefault();
    const next = Math.min(Math.max(cursor + (e.key === "ArrowUp" ? -1 : 1), 0), history.length);
    setCursor(next);
    setInput(history[next] ?? "");
  };

  return (
    <>
      <Screen ref={screenRef} role="log" aria-label="Terminal output" tabIndex={0}>
        {lines.map((line, i) => (
          <ScreenLine key={i}>
            {line.isInput && <Prompt aria-hidden="true">$ </Prompt>}
            {line.text || " "}
          </ScreenLine>
        ))}
      </Screen>
      <TerminalForm onSubmit={submit}>
        <Prompt aria-hidden="true">$</Prompt>
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          aria-label="Terminal command"
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="send"
        />
      </TerminalForm>
    </>
  );
};
