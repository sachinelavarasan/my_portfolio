'use client';

import styled, { keyframes } from "styled-components";
import { alpha } from "../../styles/colors";

// Below this the links collapse into the menu button.
const NAV_COLLAPSE = "(max-width: 768px)";

/* A floating bar. The name reads like a folder path that follows the section on screen. */
export const Container = styled.header<{ $scrolled?: boolean }>`
  position: sticky;
  top: 12px;
  z-index: 100;
  width: min(1240px, 100% - 28px);
  margin: 12px auto 0;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: var(--radius);
  background: ${({ theme }) => alpha(theme.colors.background1, 86)};
  backdrop-filter: blur(14px) saturate(1.4);
  box-shadow: ${({ $scrolled, theme }) => ($scrolled ? `0 12px 32px -12px ${theme.colors.shadow}` : "none")};
  transition: box-shadow 0.3s ease;
`;

/* How far down the page you are, along the bottom edge. Header sets the scale while scrolling. */
export const Progress = styled.span`
  position: absolute;
  right: var(--radius);
  bottom: -1px;
  left: var(--radius);
  height: 2px;
  border-radius: 2px;
  background: ${({ theme }) => theme.colors.accentText};
  transform: scaleX(0);
  transform-origin: left;
  pointer-events: none;
`;

export const Inner = styled.nav`
  display: flex;
  align-items: center;
  height: 56px;
  padding: 0 8px 0 12px;
`;

export const Logo = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: ${({ theme }) => theme.colors.primary1};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-weight: 600;
  font-size: 15px;
  letter-spacing: -0.02em;
  white-space: nowrap;
  border-radius: var(--radius-sm);

  &:hover {
    color: ${({ theme }) => theme.colors.primary1};
  }
  &:hover .mark {
    background: ${({ theme }) => theme.colors.accentHover};
  }
`;

export const LogoMark = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: var(--radius-xs);
  background: ${({ theme }) => theme.colors.accent1};
  color: ${({ theme }) => theme.colors.onAccent};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 12.5px;
  font-weight: 600;
  transition: background 0.2s ease;
`;

export const LogoRoot = styled.span`
  color: ${({ theme }) => theme.colors.accentText};
`;

const arrive = keyframes`
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: none; }
`;

/* "/projects" after the name */
export const LogoPath = styled.span`
  display: inline-block;
  font-weight: 400;
  color: ${({ theme }) => theme.colors.text};
  animation: ${arrive} 0.25s ease both;

  /* no room beside the buttons */
  @media (max-width: 480px) {
    display: none;
  }
`;

export const NavList = styled.ul<{ $open?: boolean }>`
  display: flex;
  align-items: center;
  list-style: none;
  gap: 4px;
  margin: 0 0 0 auto;
  padding: 0;

  @media ${NAV_COLLAPSE} {
    position: absolute;
    top: calc(100% + 8px);
    left: -1px;
    width: calc(100% + 2px);
    flex-direction: column;
    align-items: stretch;
    gap: 2px;
    padding: ${({ $open }) => ($open ? "8px 8px 16px" : "0 8px")};

    background: ${({ theme }) => theme.colors.background1};
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: var(--radius);
    box-shadow: 0 16px 24px ${({ theme }) => theme.colors.shadow};

    max-height: ${({ $open }) => ($open ? "520px" : "0")};
    visibility: ${({ $open }) => ($open ? "visible" : "hidden")};
    overflow: hidden;
    transition: max-height 0.25s ease, padding 0.25s ease, visibility 0.25s;
  }
`;

/* Sections without $inBar only show in the collapsed menu */
export const NavEntry = styled.li<{ $inBar?: boolean }>`
  display: ${({ $inBar }) => ($inBar ? "block" : "none")};

  @media ${NAV_COLLAPSE} {
    display: block;
  }
`;

export const NavLink = styled.a<{ $active?: boolean; $filled?: boolean }>`
  display: flex;
  align-items: center;
  height: 40px;
  padding: 0 14px;
  border-radius: var(--radius-sm);
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 13px;
  color: ${({ theme, $active }) => ($active ? theme.colors.primary1 : theme.colors.text)};
  background: ${({ theme, $active }) => ($active ? alpha(theme.colors.accentText, 14) : "transparent")};
  transition: color 0.2s ease, background 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.primary1};
    background: ${({ theme }) => alpha(theme.colors.accentText, 10)};
  }

  @media ${NAV_COLLAPSE} {
    height: auto;
    padding: 12px 14px;
    font-size: 16px;
  }
  /* the one that matters most: a solid button in the wide bar */
  @media not all and ${NAV_COLLAPSE} {
    ${({ $filled }) =>
      $filled &&
      `
      margin-left: 6px;
      font-weight: 500;
      &, &:hover {
        color: var(--on-primary);
        background: var(--primary);
      }
      &:hover {
        background: color-mix(in srgb, var(--primary) 84%, var(--heading));
      }
    `}
  }
`;

export const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-left: 8px;

  @media ${NAV_COLLAPSE} {
    margin-left: auto;
  }
`;

const iconButton = `
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: var(--radius-sm);
  background: transparent;
  cursor: pointer;
  transition: color 0.2s ease, border-color 0.2s ease, background 0.2s ease;
`;

export const MenuButton = styled.button`
  ${iconButton};
  display: none;
  color: ${({ theme }) => theme.colors.primary1};
  border: 1px solid ${({ theme }) => theme.colors.border};

  &:hover {
    border-color: ${({ theme }) => alpha(theme.colors.accentText, 55)};
  }

  @media ${NAV_COLLAPSE} {
    display: inline-flex;
  }
`;

export const PaletteButton = styled.button`
  ${iconButton};
  color: ${({ theme }) => theme.colors.primary1};
  border: 1px solid ${({ theme }) => theme.colors.border};

  &:hover {
    color: ${({ theme }) => theme.colors.accentText};
    border-color: ${({ theme }) => alpha(theme.colors.accentText, 55)};
  }
`;

/* Shows the current theme: sun on amber in light, moon on the accent tint in dark */
export const ToggleButton = styled.button`
  ${iconButton};
  view-transition-name: theme-toggle;
  color: ${({ theme }) => theme.colors.accentText};
  background: ${({ theme }) => alpha(theme.colors.accentText, 14)};
  border: 1px solid ${({ theme }) => theme.colors.border};

  &:hover {
    border-color: ${({ theme }) => alpha(theme.colors.accentText, 55)};
  }
  :root[data-theme="light"] & {
    color: var(--warn);
    background: color-mix(in srgb, var(--warn) 10%, transparent);
  }

  &.charging {
    animation: theme-overload 600ms cubic-bezier(0.65, 0, 0.35, 1) both;
  }

  svg {
    grid-area: 1 / 1;
    transition:
      transform 600ms cubic-bezier(0.4, 0, 0.2, 1),
      opacity 350ms cubic-bezier(0.4, 0, 0.2, 1);
  }
  display: inline-grid;
  place-items: center;

  .icon-sun {
    opacity: 0;
    transform: rotate(90deg) scale(0.5);
  }
  :root[data-theme="light"] & .icon-sun {
    opacity: 1;
    transform: none;
  }
  :root[data-theme="light"] & .icon-moon {
    opacity: 0;
    transform: rotate(-90deg) scale(0.5);
  }
  &:hover .icon-moon {
    transform: rotate(-14deg) translateY(-1px);
  }
  :root[data-theme="light"] &:hover .icon-sun {
    transform: rotate(30deg);
  }
`;
