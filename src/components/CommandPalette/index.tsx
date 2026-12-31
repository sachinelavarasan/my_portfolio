'use client';

import { KeyboardEvent, useEffect, useId, useRef, useState } from "react";
import {
  AtSign,
  Copy,
  Download,
  ExternalLink,
  Hash,
  LucideIcon,
  Search,
  SunMoon,
  SquareTerminal,
  X,
} from "lucide-react";

import { navItems, profile } from "../../constants/constants";
import { toggleTheme } from "../../lib/theme";
import { track, trackLink } from "../../lib/track";
import { PaletteMode, onOpenPalette } from "./events";
import { Terminal } from "./Terminal";
import { CloseButton, Dialog, Empty, Hint, Option, Options, SearchRow } from "./elements";

interface Action {
  label: string;
  keywords?: string;
  group: string;
  Icon: LucideIcon;
  // Return true to keep the palette open
  run: () => boolean | void | Promise<boolean | void>;
}

const openTab = (url: string) => {
  trackLink(url, "command_palette");
  window.open(url, "_blank", "noopener,noreferrer");
};

export const CommandPalette = ({ hasBlog }: { hasBlog: boolean }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState(false);
  // Goes up on every opening, so the content remounts and takes focus again
  const [session, setSession] = useState(0);
  const [mode, setMode] = useState<PaletteMode>("list");
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [notice, setNotice] = useState("");
  const listId = useId();

  const close = () => dialogRef.current?.close();

  useEffect(() => {
    const show = (nextMode: PaletteMode = "list") => {
      const dialog = dialogRef.current;
      if (!dialog || dialog.open) return;
      setMode(nextMode);
      setQuery("");
      setActive(0);
      setNotice("");
      setOpen(true);
      setSession((n) => n + 1);
      dialog.showModal();
    };
    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key.toLowerCase() !== "k" || !(e.metaKey || e.ctrlKey) || e.shiftKey || e.altKey) return;
      e.preventDefault();
      if (dialogRef.current?.open) dialogRef.current.close();
      else show();
    };
    window.addEventListener("keydown", onKeyDown);
    const unsubscribe = onOpenPalette(show);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      unsubscribe();
    };
  }, []);

  // Keep the page behind the dialog still.
  useEffect(() => {
    if (!open) return;
    const { overflow } = document.documentElement.style;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = overflow;
    };
  }, [open]);

  useEffect(() => {
    if (open && mode === "list") inputRef.current?.focus();
  }, [open, mode, session]);

  useEffect(() => {
    listRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" });
  }, [active, query]);

  const actions: Action[] = [
    {
      label: "Open terminal",
      keywords: "shell console cli",
      group: "Play",
      Icon: SquareTerminal,
      run: () => {
        setMode("terminal");
        return true;
      },
    },
    ...navItems.filter((item) => hasBlog || item.id !== "blog").map((item) => ({
      label: `Go to ${item.label}`,
      group: "Section",
      Icon: Hash,
      run: () => {
        // After the dialog closes, so the restored focus and scroll lock don't cancel the scroll
        setTimeout(() => {
          document.getElementById(item.id)?.scrollIntoView();
          window.history.replaceState(null, "", `#${item.id}`);
        }, 50);
      },
    })),
    {
      label: "Switch theme",
      keywords: "dark light mode",
      group: "Action",
      Icon: SunMoon,
      run: () => {
        toggleTheme();
        return true;
      },
    },
    {
      label: "Download resume",
      keywords: "cv pdf",
      group: "Action",
      Icon: Download,
      run: () => openTab(profile.resume),
    },
    {
      label: "Copy email address",
      keywords: "contact mail",
      group: "Action",
      Icon: Copy,
      run: async () => {
        try {
          track("click_email", { button_location: "command_palette", link_type: "copy" });
          await navigator.clipboard.writeText(profile.email);
          setNotice("Email address copied.");
        } catch {
          setNotice(profile.email);
        }
        return true;
      },
    },
    {
      label: "Send an email",
      keywords: "contact mail hire",
      group: "Action",
      Icon: AtSign,
      run: () => {
        const url = `mailto:${profile.email}`;
        trackLink(url, "command_palette");
        window.location.href = url;
      },
    },
    ...[
      { label: "Open GitHub", url: profile.socials.github },
      { label: "Open LinkedIn", url: profile.socials.linkedin },
      { label: "Open dev.to", url: profile.socials.devto },
    ].map(({ label, url }) => ({ label, group: "Link", Icon: ExternalLink, run: () => openTab(url) })),
  ];

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const results = actions.filter((a) => {
    const text = `${a.label} ${a.group} ${a.keywords ?? ""}`.toLowerCase();
    return words.every((w) => text.includes(w));
  });

  const choose = async (action?: Action) => {
    if (!action) return;
    setNotice("");
    if (!(await action.run())) close();
  };

  const onInputKeyDown = (e: KeyboardEvent) => {
    if (e.nativeEvent.isComposing) return;
    if (e.key === "Enter") {
      e.preventDefault();
      choose(results[active]);
    } else if ((e.key === "ArrowDown" || e.key === "ArrowUp") && results.length) {
      e.preventDefault();
      setActive((active + (e.key === "ArrowDown" ? 1 : -1) + results.length) % results.length);
    }
  };

  return (
    <Dialog
      ref={dialogRef}
      aria-label={mode === "terminal" ? "Terminal" : "Command palette"}
      // "close" fires late: ignore it if the palette was reopened in the meantime
      onClose={() => {
        if (!dialogRef.current?.open) setOpen(false);
      }}
      // A click on the dialog element itself is a click on the backdrop; the content covers the rest.
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      {open && (
        <div className="content" key={session}>
          <CloseButton type="button" onClick={close} aria-label="Close">
            <X size={18} aria-hidden="true" />
          </CloseButton>

          {mode === "terminal" ? (
            <Terminal onExit={() => setMode("list")} />
          ) : (
            <>
              <SearchRow>
                <Search size={18} aria-hidden="true" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setActive(0);
                  }}
                  onKeyDown={onInputKeyDown}
                  placeholder="Type a command or search"
                  role="combobox"
                  aria-label="Search commands"
                  aria-expanded="true"
                  aria-autocomplete="list"
                  aria-controls={listId}
                  aria-activedescendant={results.length ? `${listId}-${active}` : undefined}
                  autoComplete="off"
                  spellCheck={false}
                />
              </SearchRow>
              <Options ref={listRef} id={listId} role="listbox" aria-label="Commands">
                {results.map((action, i) => (
                  <Option
                    key={action.label}
                    id={`${listId}-${i}`}
                    role="option"
                    aria-selected={i === active}
                    onPointerMove={() => i !== active && setActive(i)}
                    onClick={() => choose(action)}
                  >
                    <action.Icon size={17} aria-hidden="true" />
                    <span>{action.label}</span>
                    <small>{action.group}</small>
                  </Option>
                ))}
              </Options>
              {!results.length && <Empty>No matching commands.</Empty>}
            </>
          )}

          <Hint role="status">
            {notice ||
              (mode === "terminal"
                ? "↑↓ history · type exit to go back · esc to close"
                : "↑↓ to move · enter to select · esc to close")}
          </Hint>
        </div>
      )}
    </Dialog>
  );
};
