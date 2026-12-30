'use client';

import Link from "next/link";
import styled from "styled-components";

import { Prose } from "../Notes/elements";

/* ---------- List of posts (home page and /blog) ---------- */

export const PostRows = styled.ul`
  margin: 0;
  padding: 0;

  li {
    border-top: 1px solid ${({ theme }) => theme.colors.border};
  }
`;

export const PostLink = styled(Link)`
  display: grid;
  gap: 8px;
  padding: 24px var(--pad);
  color: ${({ theme }) => theme.colors.text};
  transition: background 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.text};
    background: ${({ theme }) => theme.colors.background2};
  }
  &:focus-visible {
    outline-offset: -4px;
  }
  strong {
    font-size: 21px;
    font-weight: 500;
    line-height: 1.3;
    letter-spacing: -0.02em;
    color: ${({ theme }) => theme.colors.primary1};
  }
  .description {
    max-width: 640px;
    font-size: 15.5px;
    line-height: 1.55;
  }
`;

export const PostMeta = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 13px;
  line-height: 1.5;
  color: ${({ theme }) => theme.colors.text};

  b {
    font-weight: 500;
    color: var(--warn);
  }
`;

/* The list on /blog sits in a box of its own */
export const PostBox = styled.div`
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: var(--radius);
  background: ${({ theme }) => theme.colors.background1};
  box-shadow: var(--lift);

  li:first-child {
    border-top: none;
  }
`;

/* ---------- One post ---------- */

export const PostHeader = styled.header`
  margin-bottom: 36px;
  padding-bottom: 28px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};

  .back {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 13.5px;
    color: ${({ theme }) => theme.colors.accentText};
  }
`;

export const PostBody = styled(Prose)`
  font-size: 17.5px;

  h2 {
    margin-top: 44px;
    border-bottom: none;
    padding-bottom: 0;
    letter-spacing: -0.02em;
  }
  h2:first-child {
    margin-top: 0;
  }
  p {
    margin-bottom: 18px;
  }
  pre {
    overflow-x: auto;
    margin: 0 0 22px;
    padding: 18px 20px;
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: var(--radius-sm);
    background: ${({ theme }) => theme.colors.background2};
    font-size: 14.5px;
    line-height: 1.65;
  }
  pre code {
    padding: 0;
    font-size: inherit;
    background: none;
  }
  img {
    max-width: 100%;
    height: auto;
    border-radius: var(--radius-sm);
  }
  blockquote {
    margin: 0 0 20px;
    padding-left: 18px;
    border-left: 3px solid ${({ theme }) => theme.colors.accentText};
  }
`;
