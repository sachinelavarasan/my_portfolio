'use client';

import styled from "styled-components";
import { Theme } from "../../types";
import { Node } from "../../styles/GlobalComponents";


/* The end of the wire: the whole node lights up when the request arrives */
export const ContactNode = styled(Node)`
  transition: background 0.6s ease, border-color 0.6s ease;

  > * {
    transition: color 0.6s ease;
  }
  &[data-reached] {
    --heading: var(--on-accent);
    --body: var(--on-accent);
    --border: color-mix(in srgb, var(--on-accent) 35%, var(--accent));
    --bg: transparent;
    --accent-text: var(--on-accent);
    --primary: var(--on-accent);
    --on-primary: var(--accent);
    border-color: var(--accent);
    background: var(--accent);
  }
  &[data-reached] a {
    border-color: var(--on-accent);
  }
`;

export const ContactWrapper = styled.div<{ theme: Theme }>`
  padding: 0 var(--pad) 48px;

  @media ${(p) => p.theme.breakpoints.sm} {
    padding-bottom: 28px;
  }
`;


export const ContactTagline = styled.p<{ theme: Theme }>`
  font-size: 20px;
  font-weight: 400;
  line-height: 1.55;
  color: ${(p) => p.theme.colors.text};
  max-width: 640px;
  margin: 0 0 32px;

  @media ${(p) => p.theme.breakpoints.sm} {
    font-size: 16px;
    margin-bottom: 24px;
  }
`;


export const ContactButtons = styled.div<{ theme: Theme }>`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;

  @media ${(p) => p.theme.breakpoints.sm} {
    flex-direction: column;
    width: 100%;

    a {
      width: 100%;
    }
  }
`;
