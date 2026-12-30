'use client';

import styled from "styled-components";

export const WireSvg = styled.svg`
  position: absolute;
  top: 0;
  left: 0;
  z-index: -1;
  overflow: visible;
  pointer-events: none;

  path {
    fill: none;
    stroke-width: 2;
    /* the reduced-motion rule in globals.ts would otherwise animate "d", and Wire would measure
       the path before it has its final shape */
    transition: none !important;
  }
  .base {
    stroke: ${({ theme }) => theme.colors.border};
  }
  .live {
    stroke: ${({ theme }) => theme.colors.accentText};
  }
  .packet circle {
    fill: ${({ theme }) => theme.colors.accentText};
  }
  .packet circle:first-child {
    opacity: 0.22;
  }
`;

/* Minimap of the diagram, only where there is free space beside the canvas */
export const MapSvg = styled.svg`
  position: fixed;
  right: 24px;
  top: 50%;
  z-index: 5;
  transform: translateY(-50%);
  max-height: 76vh;
  overflow: visible;
  cursor: pointer;

  path {
    fill: none;
    stroke: ${({ theme }) => theme.colors.text};
    stroke-width: 10;
    opacity: 0.5;
  }
  .node {
    fill: ${({ theme }) => theme.colors.border};
  }
  .view {
    fill: ${({ theme }) => theme.colors.accentText};
    fill-opacity: 0.14;
    stroke: ${({ theme }) => theme.colors.accentText};
    stroke-width: 14;
  }

  @media (max-width: 1500px) {
    display: none;
  }
`;
