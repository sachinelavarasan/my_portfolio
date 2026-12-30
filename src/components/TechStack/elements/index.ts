'use client';

import styled from "styled-components";

export const SkillGrid = styled.ul`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 20px 16px;
  margin: 0;
  padding: 28px var(--pad) 30px;

  @media ${(props) => props.theme.breakpoints.sm} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

export const SkillCardContainer = styled.li`
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;

  img {
    width: 26px;
    height: 26px;
    object-fit: contain;
    flex-shrink: 0;
  }

  /* flip single-colour logos only in the theme where they'd disappear */
  :root:not([data-theme="light"]) & img.tone-dark {
    filter: invert(1) brightness(0.92);
  }
  :root[data-theme="light"] & img.tone-light {
    filter: invert(1);
  }
`;

export const SkillName = styled.span`
  font-size: 17px;
  line-height: 1.25;
  letter-spacing: -0.015em;
  color: ${(props) => props.theme.colors.primary1};
`;
