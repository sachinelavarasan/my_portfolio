'use client';

import styled, { css } from 'styled-components';

/* The page is one system diagram: sections are nodes on an open canvas, joined by the wire that
   components/Wire draws between every [data-node], in order. */
export const Section = styled.section`
  position: relative;
  margin-top: var(--wire-gap);
`

/* A node. $width and $left place it on the canvas; narrow screens use the full width. */
export const Node = styled.div<{ $width?: string; $left?: string }>`
  position: relative;
  width: ${(props) => props.$width ?? "100%"};
  margin-left: ${(props) => props.$left ?? "0"};
  overflow: hidden;
  border: 1px solid ${(props) => props.theme.colors.border};
  border-radius: var(--radius);
  background: ${(props) => props.theme.colors.background1};
  box-shadow: var(--lift);
  transition: border-color 0.5s ease;

  /* the request has arrived */
  &[data-reached] {
    border-color: color-mix(in srgb, var(--accent-text) 45%, var(--border));
  }

  @media ${(props) => props.theme.breakpoints.lg} {
    width: 100%;
    margin-left: 0;
  }
`

/* Strip along the top of a node, with a light that comes on when the request arrives */
export const NodeBar = styled.p`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin: 0;
  padding: 11px var(--pad);
  border-bottom: 1px solid ${(props) => props.theme.colors.border};
  font-family: ${(props) => props.theme.fonts.mono};
  font-size: 13px;
  line-height: 1.5;
  color: ${(props) => props.theme.colors.text};

  &::after {
    content: "";
    flex-shrink: 0;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${(props) => props.theme.colors.border};
    transition: background 0.4s ease, box-shadow 0.4s ease;
  }
  [data-reached] > &::after,
  [data-reached] > div > &::after {
    background: ${(props) => props.theme.colors.accentText};
    box-shadow: 0 0 0 4px color-mix(in srgb, var(--accent-text) 20%, transparent);
  }
`

/* Short line from a node to its neighbour or to the trunk. The parent needs position: relative. */
export const stub = css`
  content: "";
  position: absolute;
  height: 2px;
  background: ${(props) => props.theme.colors.border};
  transition: background 0.5s ease;

  @media ${(props) => props.theme.breakpoints.lg} {
    display: none;
  }
`

/* Two offset columns with the wire running down the gutter between them */
export const Trunk = styled.div<{ $split: number }>`
  --gutter: 96px;
  display: grid;
  grid-template-columns:
    calc(${(props) => props.$split * 100}% - var(--gutter) / 2)
    calc(${(props) => (1 - props.$split) * 100}% - var(--gutter) / 2);
  column-gap: var(--gutter);
  align-items: start;
  margin-top: var(--wire-gap);

  @media ${(props) => props.theme.breakpoints.lg} {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 48px;
  }
`

export const TrunkColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 72px;

  &:last-child {
    margin-top: 150px;
  }

  /* one column: items go back to their own order (TrunkItem sets it) */
  @media ${(props) => props.theme.breakpoints.lg} {
    display: contents;
  }
`

export const TrunkItem = styled.div<{ $order: number }>`
  position: relative;
  order: ${(props) => props.$order};

  &::before {
    ${stub};
    top: 72px;
    width: calc(var(--gutter) / 2);
    left: ${(props) => (props.$order % 2 ? "calc(var(--gutter) / -2)" : "100%")};
  }
  &[data-reached]::before {
    background: ${(props) => props.theme.colors.accentText};
  }
  &[data-reached] > * {
    border-color: color-mix(in srgb, var(--accent-text) 45%, var(--border));
  }
`

/* Section heading */
export const SectionTitle = styled.h2`
  margin: 0;
  padding: 40px var(--pad) 32px;
  font-size: clamp(36px, 5.4vw, 64px);
  font-weight: 500;
  line-height: 1;
  letter-spacing: -0.045em;
  color: ${(props) => props.theme.colors.primary1};

  @media ${(props) => props.theme.breakpoints.sm} {
    padding-top: 30px;
    padding-bottom: 24px;
  }
`

/* Small monospace heading inside a section */
export const SubLabel = styled.h3`
  margin: 0;
  padding: 40px var(--pad) 14px;
  font-family: ${(props) => props.theme.fonts.mono};
  font-size: 13px;
  font-weight: 400;
  line-height: 1.4;
  color: ${(props) => props.theme.colors.text};
`

/* Cells sit in a CellGrid. Every cell draws its own hairline and the 1px gap makes them overlap,
   so any arrangement of cells gives single, even lines. */
export const cellGrid = css`
  display: grid;
  gap: 1px;
  overflow: hidden;
  /* the outermost lines fall on the frame's own lines */
  border-top: 1px solid ${(props) => props.theme.colors.border};
`

export const cell = css`
  min-width: 0;
  background: ${(props) => props.theme.colors.background1};
  box-shadow: 0 0 0 1px ${(props) => props.theme.colors.border};
  transition: background 0.2s ease;
`

/* A cell that is a link or a button */
export const linkCell = css`
  ${cell};
  cursor: pointer;

  &:hover {
    background: ${(props) => props.theme.colors.background2};
  }
  &:focus-visible {
    outline-offset: -4px;
  }
`

const buttonBase = css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  min-height: 44px;
  padding: 10px 18px;
  border-radius: var(--radius-sm);
  font-family: ${(props) => props.theme.fonts.mono};
  font-size: 13.5px;
  font-weight: 500;
  line-height: 1.2;
  text-decoration: none;
  cursor: pointer;
  transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease;

  &:active {
    transform: translateY(1px);
  }
`

/* Solid primary button */
export const PrimaryButton = styled.a`
  ${buttonBase};
  background: var(--primary);
  color: var(--on-primary);
  border: 1px solid var(--primary);

  &:hover {
    background: color-mix(in srgb, var(--primary) 84%, var(--heading));
    color: var(--on-primary);
  }
`

/* Outlined secondary button */
export const OutlineButton = styled.a`
  ${buttonBase};
  background: ${(props) => props.theme.colors.background1};
  color: ${(props) => props.theme.colors.primary1};
  border: 1px solid ${(props) => props.theme.colors.border};

  &:hover {
    border-color: ${(props) => props.theme.colors.accentText};
    color: ${(props) => props.theme.colors.accentText};
  }
`
