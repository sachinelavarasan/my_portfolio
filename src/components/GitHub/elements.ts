'use client';

import styled, { keyframes } from "styled-components";
import { alpha } from "../../styles/colors";
import { Theme } from "../../types";
import { cell, cellGrid, linkCell, OutlineButton } from "../../styles/GlobalComponents";

// Contribution levels: empty cell, then the accent at increasing strength (no other hues).
// --accent-text is the accent itself on dark and a deeper shade on white, so pale levels stay visible.
const levelColors = [
  "var(--graph-empty)",
  alpha("var(--accent-text)", 30),
  alpha("var(--accent-text)", 55),
  alpha("var(--accent-text)", 80),
  "var(--accent-text)",
];

const shimmerAnim = keyframes`
  0%   { background-position: -600px 0; }
  100% { background-position:  600px 0; }
`;


export const GraphWrapper = styled.div<{ theme: Theme }>`
  padding: 26px var(--pad) 24px;
  border-top: 1px solid ${(p) => p.theme.colors.border};
  border-bottom: 1px solid ${(p) => p.theme.colors.border};
`;

export const GraphHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
`;

export const GraphTotal = styled.span<{ theme: Theme }>`
  font-size: 14px;
  color: ${(p) => p.theme.colors.text};

  strong {
    font-size: 18px;
    font-weight: 700;
    color: ${(p) => p.theme.colors.accentText};
  }
`;

export const GraphScroll = styled.div<{ theme: Theme }>`
  width: 100%;
  overflow-x: auto;
  scrollbar-width: thin;
  scrollbar-color: ${(p) => p.theme.colors.border} transparent;

  svg {
    display: block;
    width: 100%;
    height: auto;
  }

  .label {
    font-size: 9px;
    fill: ${(p) => p.theme.colors.textSubtle};
  }

  ${levelColors.map((c, i) => `rect.lvl-${i} { fill: ${c}; }`).join("\n")}

  rect:hover {
    stroke: ${(p) => p.theme.colors.primary1};
    stroke-width: 1;
  }
`;

export const GraphFooter = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-top: 10px;
`;

export const GraphLegend = styled.div<{ theme: Theme }>`
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: ${(p) => p.theme.colors.textSubtle};

  span {
    width: 11px;
    height: 11px;
    border-radius: 2.5px;
  }
  ${levelColors.map((c, i) => `span.lvl-${i} { background: ${c}; }`).join("\n")}
`;

export const GraphSkeleton = styled.div`
  height: 150px;
  border-radius: var(--radius-sm);
  background: linear-gradient(
    90deg,
    ${alpha("var(--heading)", 4)} 25%,
    ${alpha("var(--heading)", 8)} 50%,
    ${alpha("var(--heading)", 4)} 75%
  );
  background-size: 600px 100%;
  animation: ${shimmerAnim} 1.6s linear infinite;
`;


export const ReposGrid = styled.div<{ theme: Theme }>`
  ${cellGrid};
  grid-template-columns: repeat(3, minmax(0, 1fr));

  @media ${(p) => p.theme.breakpoints.lg} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  @media ${(p) => p.theme.breakpoints.sm} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const RepoCard = styled.a<{ theme: Theme }>`
  ${linkCell};
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 26px 28px 24px;

  @media ${(p) => p.theme.breakpoints.sm} {
    padding: 20px var(--pad);
  }
`;

export const RepoName = styled.span<{ theme: Theme }>`
  font-family: ${(p) => p.theme.fonts.mono};
  font-size: 14.5px;
  font-weight: 500;
  color: ${(p) => p.theme.colors.primary1};
  word-break: break-word;
  line-height: 1.3;
`;

export const RepoDescription = styled.p<{ theme: Theme }>`
  font-size: 14px;
  line-height: 1.55;
  color: ${(p) => p.theme.colors.text};
  margin: 0;
  flex: 1;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

export const RepoMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  margin-top: 4px;
`;

export const RepoMetaItem = styled.span<{ theme: Theme }>`
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 13px;
  color: ${(p) => p.theme.colors.textSubtle};
`;

export const RepoLanguageDot = styled.span<{ $color: string }>`
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: ${(p) => p.$color};
  display: inline-block;
  flex-shrink: 0;
`;


export const SkeletonCard = styled.div`
  ${cell};
  height: 148px;
  background: linear-gradient(
    90deg,
    ${alpha("var(--heading)", 4)} 25%,
    ${alpha("var(--heading)", 8)} 50%,
    ${alpha("var(--heading)", 4)} 75%
  );
  background-size: 600px 100%;
  animation: ${shimmerAnim} 1.6s linear infinite;
`;


export const CtaRow = styled.div`
  padding: 24px var(--pad) 28px;
  border-top: 1px solid ${(p) => p.theme.colors.border};
`;

export const GHCta = styled(OutlineButton)`
  @media (max-width: 480px) {
    width: 100%;
  }
`;
