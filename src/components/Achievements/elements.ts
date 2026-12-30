'use client';

import styled from "styled-components";
import { cell, cellGrid } from "../../styles/GlobalComponents";

export const StatsStrip = styled.div`
  ${cellGrid};
  grid-template-columns: repeat(4, minmax(0, 1fr));

  @media ${(p) => p.theme.breakpoints.md} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

export const StatCard = styled.div`
  ${cell};
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 28px var(--pad) 30px;

  @media ${(p) => p.theme.breakpoints.sm} {
    padding: 20px var(--pad) 22px;
  }
`;

export const StatNumber = styled.span`
  font-size: clamp(36px, 4.4vw, 52px);
  font-weight: 500;
  line-height: 1;
  letter-spacing: -0.05em;
  font-variant-numeric: tabular-nums;
  color: ${(p) => p.theme.colors.primary1};
`;

export const StatLabel = styled.span`
  font-size: 15px;
  line-height: 1.4;
  color: ${(p) => p.theme.colors.text};
`;

export const AchievementsGrid = styled.div`
  ${cellGrid};
  grid-template-columns: repeat(3, minmax(0, 1fr));

  @media ${(p) => p.theme.breakpoints.lg} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const AchievementCard = styled.div`
  ${cell};
  display: flex;
  flex-direction: column;
  gap: 40px;
  padding: 30px var(--pad) 36px;

  @media ${(p) => p.theme.breakpoints.lg} {
    flex-direction: row;
    gap: 22px;
    padding: 24px var(--pad);
  }
`;

export const AchievementIcon = styled.div`
  flex-shrink: 0;
  color: ${(p) => p.theme.colors.accentText};
`;

export const AchievementContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
`;

export const AchievementTitle = styled.h3`
  margin: 0;
  font-size: 20px;
  font-weight: 500;
  line-height: 1.25;
  letter-spacing: -0.025em;
  color: ${(p) => p.theme.colors.primary1};
`;

export const AchievementMeta = styled.span`
  font-family: ${(p) => p.theme.fonts.mono};
  font-size: 13px;
  color: ${(p) => p.theme.colors.accentText};
`;

export const AchievementDescription = styled.p`
  margin: 0;
  font-size: 15px;
  line-height: 1.55;
  color: ${(p) => p.theme.colors.text};
`;
