'use client';

import styled, { keyframes } from "styled-components";
import { cell, cellGrid, linkCell, Node, stub } from "../../../styles/GlobalComponents";

/* Where the request starts */
export const Visitor = styled.p`
  display: table;
  margin: 0 0 0 6%;
  padding: 9px 16px;
  border-radius: var(--radius-sm);
  font-family: ${(props) => props.theme.fonts.mono};
  font-size: 13px;
  font-weight: 500;
  color: ${(props) => props.theme.colors.onAccent};
  background: ${(props) => props.theme.colors.accent1};

  span {
    margin-left: 8px;
    font-weight: 400;
  }
`;

/* Main node on the left; photo and terminal hang off its right side, lower down */
export const Hero = styled.section`
  --hero-gap: 72px;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 31%;
  gap: var(--hero-gap);
  align-items: start;
  margin-top: 64px;

  @media ${(props) => props.theme.breakpoints.lg} {
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
    margin-top: 48px;
  }
`;

/* The hero node fades open on its right side, so the needles show through away from the text */
export const HeroNode = styled(Node)`
  background: linear-gradient(90deg, var(--bg) 62%, color-mix(in srgb, var(--bg) 20%, transparent));

  @media ${(props) => props.theme.breakpoints.lg} {
    background: var(--bg);
  }
`;

export const IntroBody = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  min-height: 500px;
  padding: 32px var(--pad) 40px;

  @media ${(props) => props.theme.breakpoints.lg} {
    min-height: 420px;
  }
  @media ${(props) => props.theme.breakpoints.sm} {
    min-height: 360px;
    padding-bottom: 24px;
  }
`;

export const Side = styled.div`
  display: grid;
  gap: 40px;
  margin-top: 84px;

  @media ${(props) => props.theme.breakpoints.lg} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
    margin-top: 0;
  }
`;

export const SideNode = styled.div`
  position: relative;
  display: grid;

  &::before {
    ${stub};
    top: 60px;
    right: 100%;
    width: var(--hero-gap);
  }
  /* the terminal hangs below the photo */
  & + &::before {
    top: -40px;
    right: auto;
    left: 60px;
    width: 2px;
    height: 40px;
  }
  &[data-reached]::before {
    background: ${(props) => props.theme.colors.accentText};
  }
  > button {
    border: 1px solid ${(props) => props.theme.colors.border};
    border-radius: var(--radius);
    box-shadow: var(--lift);
  }
`;

const rise = keyframes`
  from { transform: translateY(105%); }
  to { transform: none; }
`;

export const Headline = styled.h1`
  margin: 0;
  font-size: clamp(44px, 7.2vw, 92px);
  font-weight: 500;
  line-height: 0.98;
  letter-spacing: -0.055em;
  color: ${(props) => props.theme.colors.primary1};

  /* each line slides up from behind its own edge */
  > span {
    display: block;
    overflow: hidden;
    padding-bottom: 0.12em;
    margin-bottom: -0.12em;
  }
  > span > span {
    display: block;
    animation: ${rise} 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  }
  .word {
    color: ${(props) => props.theme.colors.accentText};
  }
  > span:last-child > span {
    animation-delay: 0.09s;
  }
`;

export const Tagline = styled.p`
  margin: 28px 0 0;
  max-width: 480px;
  font-size: 19px;
  line-height: 1.5;
  color: ${(props) => props.theme.colors.text};

  @media ${(props) => props.theme.breakpoints.sm} {
    margin-top: 20px;
    font-size: 17px;
  }
`;

export const HeroButtons = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 36px;

  @media ${(props) => props.theme.breakpoints.sm} {
    margin-top: 28px;

    a:first-child {
      width: 100%;
    }
    a:not(:first-child) {
      flex: 1;
    }
  }
`;

/* Which kind of app the hero is showing */
export const Surfaces = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 0 0 auto -12px;
  padding-bottom: 28px;

  button {
    min-height: 36px;
    padding: 0 12px;
    border: none;
    border-radius: var(--radius-sm);
    font-family: ${(props) => props.theme.fonts.mono};
    font-size: 13px;
    color: ${(props) => props.theme.colors.text};
    background: transparent;
    cursor: pointer;
    transition: color 0.2s ease, background 0.2s ease;

    &:hover {
      color: ${(props) => props.theme.colors.primary1};
    }
    &[aria-pressed="true"] {
      color: ${(props) => props.theme.colors.accentText};
      background: color-mix(in srgb, var(--accent-text) 13%, transparent);
    }
  }
`;

/* Fixed area the frame changes shape in, so nothing around it moves. The wire crosses behind the
   frame and carries on down to the terminal. */
export const Stage = styled.div`
  position: relative;
  display: grid;
  place-items: center;
  height: 430px;

  &::before,
  &::after {
    content: "";
    position: absolute;
    z-index: -1;
    background: ${(props) => props.theme.colors.border};
    transition: background 0.5s ease;
  }
  &::before {
    top: 60px;
    left: 0;
    width: 50%;
    height: 2px;
  }
  &::after {
    top: 60px;
    bottom: 0;
    left: 60px;
    width: 2px;
  }
  [data-reached] > &::before,
  [data-reached] > &::after {
    background: ${(props) => props.theme.colors.accentText};
  }

  @media ${(props) => props.theme.breakpoints.lg} {
    height: auto;
    aspect-ratio: 1;

    &::before,
    &::after {
      display: none;
    }
  }
`;

export const Frame = styled.div`
  --strip: 40px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  width: 100%;
  height: 100%;
  border: 1px solid ${(props) => props.theme.colors.border};
  border-radius: var(--radius);
  background: ${(props) => props.theme.colors.background1};
  box-shadow: var(--lift);
  transition:
    width 0.6s cubic-bezier(0.3, 1.2, 0.4, 1),
    height 0.6s cubic-bezier(0.3, 1.2, 0.4, 1),
    border-radius 0.6s ease,
    border-width 0.4s ease,
    border-color 0.4s ease;

  &[data-surface="Web"] {
    height: 78%;
  }
  &[data-surface="Desktop"] {
    height: 86%;
    border-radius: 8px;
  }
  &[data-surface="Mobile"] {
    --strip: 0px;
    width: 54%;
    border: 7px solid #0a1424;
    border-radius: 34px;
    box-shadow: 0 0 0 1px ${(props) => props.theme.colors.border}, var(--lift);
  }

  .strip {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    gap: 8px;
    overflow: hidden;
    height: var(--strip);
    padding: 0 14px;
    font-family: ${(props) => props.theme.fonts.mono};
    font-size: 12.5px;
    white-space: nowrap;
    color: ${(props) => props.theme.colors.text};
    transition: height 0.4s ease;
  }
  .strip b {
    font-weight: 500;
    color: ${(props) => props.theme.colors.accentText};
  }
  .strip i {
    margin-left: auto;
    font-style: normal;
    color: var(--ok);
  }
  .dots {
    flex-shrink: 0;
    width: 40px;
    height: 10px;
    background: radial-gradient(circle at 5px 5px, ${(props) => props.theme.colors.text} 4.5px, transparent 5px) 0 0 / 15px 10px;
    opacity: 0.45;
  }
  .address {
    flex: 1;
    overflow: hidden;
    padding: 4px 12px;
    border-radius: var(--radius-xs);
    text-overflow: ellipsis;
    background: ${(props) => props.theme.colors.background2};
  }
  /* minimise, maximise, close */
  .controls {
    display: flex;
    gap: 16px;
    margin-left: auto;
  }
  .controls u {
    position: relative;
    width: 10px;
    height: 10px;
    opacity: 0.8;
  }
  .controls u:nth-child(1) {
    background: linear-gradient(currentColor, currentColor) center / 10px 1.5px no-repeat;
  }
  .controls u:nth-child(2) {
    border: 1.5px solid currentColor;
  }
  .controls u:nth-child(3) {
    background:
      linear-gradient(45deg, transparent 44%, currentColor 44% 56%, transparent 56%),
      linear-gradient(-45deg, transparent 44%, currentColor 44% 56%, transparent 56%);
  }

  .photo {
    position: relative;
    flex: 1;
    min-height: 0;
    overflow: hidden;
  }
  /* the phone's camera */
  .photo::after {
    content: "";
    position: absolute;
    top: 9px;
    left: 50%;
    width: 58px;
    height: 17px;
    border-radius: 9px;
    background: #0a1424;
    transform: translateX(-50%) scale(0);
    transition: transform 0.3s ease;
  }
  &[data-surface="Mobile"] .photo::after {
    transform: translateX(-50%);
    transition-delay: 0.3s;
  }

  /* the photo is a circle with a ring: zoom in until only the picture fills the frame */
  img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.46);
    filter: grayscale(1) contrast(1.06);
    transition: filter 0.5s ease, object-position 0.6s ease, transform 0.6s ease;
  }
  /* the head sits left of the middle of the photo: centre it, and zoom out to fit the hair */
  &[data-surface="Mobile"] img {
    object-position: 36% 50%;
    transform: scale(1.32);
  }
  /* wide frames cut the photo top and bottom: keep the whole head */
  &[data-surface="Web"] img,
  &[data-surface="Desktop"] img {
    object-position: 50% 24%;
  }
  &:hover img,
  :root[data-theme="light"] & img {
    filter: none;
  }
  /* no hover on touch screens: show the photo in colour */
  @media (hover: none) {
    img {
      filter: none;
    }
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    --strip: 28px;

    .strip {
      gap: 6px;
      padding: 0 10px;
      font-size: 10.5px;
    }
    .controls {
      gap: 10px;
    }
    &[data-surface="Mobile"] {
      border-width: 4px;
      border-radius: 20px;
    }
    .photo::after {
      top: 6px;
      width: 32px;
      height: 10px;
    }
  }
`;

const blink = keyframes`
  50% { opacity: 0; }
`;

export const TerminalButton = styled.button`
  ${linkCell};
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 10px;
  padding: 30px 28px;
  border: none;
  text-align: left;

  .line {
    font-family: ${(props) => props.theme.fonts.mono};
    font-size: 19px;
    color: ${(props) => props.theme.colors.primary1};
  }
  i {
    font-style: normal;
    color: ${(props) => props.theme.colors.accentText};
  }
  b {
    display: inline-block;
    width: 10px;
    height: 19px;
    margin-left: 5px;
    vertical-align: -3px;
    background: ${(props) => props.theme.colors.accentText};
    animation: ${blink} 1.1s steps(1) infinite;
  }
  .hint {
    font-family: ${(props) => props.theme.fonts.main};
    font-size: 14.5px;
    line-height: 1.45;
    color: ${(props) => props.theme.colors.text};
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    padding: 18px;
  }
`;

/* Three small nodes stepping down to the right */
export const Stats = styled.div`
  --stat-gap: 56px;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--stat-gap);
  align-items: start;
  margin-top: var(--wire-gap);

  > :nth-child(2) {
    margin-top: 56px;
  }
  > :nth-child(3) {
    margin-top: 112px;
  }

  @media ${(props) => props.theme.breakpoints.lg} {
    gap: 14px;

    > :nth-child(n) {
      margin-top: 0;
    }
  }
  @media ${(props) => props.theme.breakpoints.sm} {
    grid-template-columns: repeat(2, minmax(0, 1fr));

    > :first-child {
      grid-column: 1 / -1;
    }
  }
`;

export const StatCell = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 26px 28px 28px;
  border: 1px solid ${(props) => props.theme.colors.border};
  border-radius: var(--radius);
  background: ${(props) => props.theme.colors.background1};
  box-shadow: var(--lift);
  transition: border-color 0.5s ease, background 0.2s ease;

  & + &::before {
    ${stub};
    top: 44px;
    right: calc(100% + 1px);
    width: var(--stat-gap);
  }
  &[data-reached] {
    border-color: color-mix(in srgb, var(--accent-text) 45%, var(--border));
  }
  &[data-reached]::before {
    background: ${(props) => props.theme.colors.accentText};
  }

  strong {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: clamp(40px, 5vw, 60px);
    font-weight: 500;
    line-height: 1;
    letter-spacing: -0.05em;
    color: ${(props) => props.theme.colors.primary1};
  }
  strong svg {
    width: 0.55em;
    height: 0.55em;
    color: ${(props) => props.theme.colors.accentText};
    transition: transform 0.2s ease;
  }
  span {
    max-width: 240px;
    font-size: 15px;
    line-height: 1.45;
    color: ${(props) => props.theme.colors.text};
  }

  &[href]:hover {
    background: ${(props) => props.theme.colors.background2};
  }
  &[href]:hover svg {
    transform: translate(3px, -3px);
  }
  &[href]:focus-visible {
    outline-offset: -4px;
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    padding: 20px var(--pad) 22px;
  }
`;

export const AboutText = styled.p`
  margin: 0;
  padding: 0 var(--pad) 40px;
  max-width: 860px;
  font-size: clamp(19px, 2.1vw, 25px);
  line-height: 1.4;
  letter-spacing: -0.02em;
  color: ${(props) => props.theme.colors.primary1};
`;

export const Facts = styled.dl<{ $columns: number }>`
  ${cellGrid};
  grid-template-columns: repeat(${(props) => props.$columns}, minmax(0, 1fr));
  margin: 0;

  > div {
    ${cell};
    padding: 24px var(--pad) 26px;
  }
  dt {
    margin-bottom: 8px;
    font-family: ${(props) => props.theme.fonts.mono};
    font-size: 13px;
    font-weight: 400;
    color: ${(props) => props.theme.colors.text};
  }
  dd {
    margin: 0;
    font-size: 17px;
    line-height: 1.35;
    letter-spacing: -0.015em;
    color: ${(props) => props.theme.colors.primary1};
  }

  @media ${(props) => props.theme.breakpoints.md} {
    grid-template-columns: ${(props) => (props.$columns === 4 ? "repeat(2, minmax(0, 1fr))" : "minmax(0, 1fr)")};

    > div {
      padding: 16px var(--pad);
    }
  }
`;
