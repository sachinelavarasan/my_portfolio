"use client";

import React, { useEffect, useRef, useState } from "react";
import { Command, Menu, X } from "lucide-react";

import {
  Actions,
  Container,
  Inner,
  Logo,
  LogoMark,
  LogoPath,
  LogoRoot,
  NavEntry,
  NavList,
  NavLink,
  MenuButton,
  PaletteButton,
  Progress,
} from "./elements";
import { ThemeToggle } from "./ThemeToggle";
import { navItems } from "../../constants/constants";
import { openPalette } from "../CommandPalette/events";

// A section becomes "current" once its top scrolls past this line (just below the sticky header).
// A fixed distance works on every screen height, unlike a percentage of the viewport.
const ACTIVE_LINE_PX = 160;

export const Header = ({ hasBlog }: { hasBlog: boolean }) => {

  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  // Set when a nav link is clicked: keep that link highlighted until the visitor scrolls themselves.
  const clickedIdRef = useRef<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  // Shadow once the page has scrolled, and the progress line.
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      const room = document.documentElement.scrollHeight - window.innerHeight;
      const done = room > 0 ? Math.min(window.scrollY / room, 1) : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${done})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the link for the section you're reading: the last one whose top has
  // passed ACTIVE_LINE_PX. Short sections like About work on any screen size.
  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => !!el);

    let frame = 0;
    const update = () => {
      frame = 0;
      if (clickedIdRef.current) return;
      let current: string | null = null;
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= ACTIVE_LINE_PX) current = section.id;
      }
      // At the very bottom the last section (Contact) may be too short to reach the line.
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom && sections.length) current = sections[sections.length - 1].id;
      setActiveId(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    // Any scrolling the visitor does themselves ends the "clicked link" hold.
    const releaseClick = () => {
      if (!clickedIdRef.current) return;
      clickedIdRef.current = null;
      onScroll();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(e.key)) releaseClick();
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("wheel", releaseClick, { passive: true });
    window.addEventListener("touchmove", releaseClick, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("wheel", releaseClick);
      window.removeEventListener("touchmove", releaseClick);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const onNavClick = (id: string) => {
    clickedIdRef.current = id;
    setActiveId(id);
    setIsOpen(false);
  };

  return (
    <Container $scrolled={scrolled || isOpen}>
      <Inner aria-label="Primary">

        <Logo
          href="#main-content"
          aria-label="Elavarasan Murugesan, back to top"
          onClick={() => { clickedIdRef.current = null; }}
        >
          <LogoMark className="mark" aria-hidden="true">EM</LogoMark>
          <span aria-hidden="true">
            <LogoRoot>~/</LogoRoot>elavarasan
            {activeId && <LogoPath key={activeId}>/{activeId}</LogoPath>}
          </span>
        </Logo>

        <NavList id="primary-navigation" $open={isOpen}>
          {navItems.filter((item) => hasBlog || item.id !== "blog").map((item) => {
            const active = activeId === item.id;
            return (
              <NavEntry key={item.id} $inBar={item.inBar}>
                <NavLink
                  href={`#${item.id}`}
                  $active={active}
                  $filled={item.id === "contact"}
                  aria-current={active ? "location" : undefined}
                  onClick={() => onNavClick(item.id)}
                >
                  {item.label}
                </NavLink>
              </NavEntry>
            );
          })}
        </NavList>

        <Actions>
          <PaletteButton
            type="button"
            onClick={() => {
              setIsOpen(false);
              openPalette();
            }}
            aria-label="Open command palette"
            aria-haspopup="dialog"
            title="Command palette (⌘K or Ctrl+K)"
          >
            <Command size={18} aria-hidden="true" />
          </PaletteButton>
          <ThemeToggle />
          <MenuButton
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-controls="primary-navigation"
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </MenuButton>
        </Actions>

      </Inner>
      <Progress ref={progressRef} aria-hidden="true" />
    </Container>
  );
};
