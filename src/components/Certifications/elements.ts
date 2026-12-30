'use client';

import styled from "styled-components";
import { cellGrid, linkCell } from "../../styles/GlobalComponents";

export const CertificationsList = styled.div`
  ${cellGrid};
`;

export const CertificationRow = styled.a`
  ${linkCell};
  display: grid;
  grid-template-columns: minmax(0, 1fr) 220px 20px;
  align-items: center;
  gap: 4px 24px;
  padding: 20px var(--pad);

  svg {
    width: 20px;
    height: 20px;
    color: ${(p) => p.theme.colors.text};
    transition: transform 0.2s ease, color 0.2s ease;
  }
  &:hover svg {
    color: ${(p) => p.theme.colors.accentText};
    transform: translate(3px, -3px);
  }

  @media ${(p) => p.theme.breakpoints.sm} {
    grid-template-columns: minmax(0, 1fr) 20px;
    padding: 16px var(--pad);

    svg {
      grid-area: 1 / 2 / span 2;
    }
  }
`;

export const Title = styled.span`
  font-size: 18px;
  line-height: 1.35;
  letter-spacing: -0.015em;
  color: ${(p) => p.theme.colors.primary1};
`;

export const Issuer = styled.span`
  font-family: ${(p) => p.theme.fonts.mono};
  font-size: 13px;
  color: ${(p) => p.theme.colors.text};
`;
