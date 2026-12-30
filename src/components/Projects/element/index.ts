'use client';

import styled, { css } from "styled-components";
import { alpha } from "../../../styles/colors";
import { ProjectCover, Theme } from "../../../types";

export const ProjectCardContainer = styled.article<{ theme: Theme }>`
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: var(--radius);
  box-shadow: var(--lift);
  background: ${({ theme }) => theme.colors.background1};
  transition: border-color 0.5s ease;
`;

export const FeaturedLabel = styled.span<{ theme: Theme }>`
  margin-bottom: 12px;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 13px;
  color: ${({ theme }) => theme.colors.accentText};
`;

/* Framed screenshot rising out of the bottom edge, lit from below in the project's own colours */
const COVER_WIDTH = {
  phones: "min(84%, 360px)",
  phone: "min(62%, 220px)",
  browser: "min(96%, 660px)",
  device: "min(98%, 660px)",
  banner: "100%",
};

export const ImageWrapper = styled.div<{ $cover: ProjectCover }>`
  position: relative;
  isolation: isolate;
  height: 320px;
  overflow: hidden;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  background: radial-gradient(
      ellipse 75% 85% at 50% 108%,
      ${({ $cover }) => alpha($cover.from, 78)},
      ${({ $cover }) => alpha($cover.to, 42)} 48%,
      transparent 100%
    )
    ${({ theme }) => theme.colors.background2};

  img {
    position: absolute;
    top: 36px;
    left: 50%;
    width: ${({ $cover }) => COVER_WIDTH[$cover.kind]};
    height: auto;
    transform: translateX(-50%);
    transition: transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
  }
  article:hover & img {
    transform: translateX(-50%) translateY(-12px);
  }
  ${({ $cover }) =>
    $cover.kind === "banner" &&
    css`
      && img {
        top: 0;
        height: 100%;
        object-fit: cover;
        object-position: 50% 20%;
      }
      article:hover && img {
        transform: translateX(-50%) scale(1.03);
      }
    `}

  @media ${({ theme }) => theme.breakpoints.sm} {
    height: 260px;
  }
`;

export const Badge = styled.span<{ theme: Theme }>`
  position: absolute;
  top: 16px;
  left: 16px;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 6px 10px;
  border-radius: var(--radius-xs);
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 12.5px;
  font-weight: 500;
  background: ${({ theme }) => theme.colors.accent1};
  color: ${({ theme }) => theme.colors.onAccent};
`;

export const CardContent = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 28px 28px 30px;

  @media ${({ theme }) => theme.breakpoints.sm} {
    padding: 22px var(--pad) 26px;
  }
`;

export const Heading = styled.h3<{ theme: Theme }>`
  font-size: 24px;
  font-weight: 500;
  line-height: 1.2;
  letter-spacing: -0.03em;
  margin: 0 0 10px;
  color: ${({ theme }) => theme.colors.primary1};
`;

/* ---------- Shared pieces ---------- */

export const Description = styled.p<{ theme: Theme; $expanded?: boolean; $clamp?: number }>`
  font-size: 15px;
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.text};
  margin: 0 0 12px;

  ${({ $expanded, $clamp }) =>
    !$expanded &&
    $clamp &&
    css`
      display: -webkit-box;
      -webkit-line-clamp: ${$clamp};
      -webkit-box-orient: vertical;
      overflow: hidden;
    `}
`;

export const ReadMore = styled.button<{ theme: Theme }>`
  align-self: flex-start;
  margin: -4px 0 14px;
  padding: 0;
  border: none;
  background: none;

  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 13px;
  color: ${({ theme }) => theme.colors.accentText};
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`;

export const TagList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 0 0 18px;
  padding: 0;
`;

export const Tag = styled.li<{ theme: Theme }>`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 12px;
  font-weight: 500;
  padding: 3px 8px;
  border-radius: var(--radius-xs);
  border: 1px solid ${({ theme }) => theme.colors.border};
  color: ${({ theme }) => theme.colors.text};
`;

export const Row = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  margin-top: auto;
`;
