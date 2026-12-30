'use client';

import styled from 'styled-components';

/* The needle field sits behind everything in here */
export const Page = styled.div`
  position: relative;
  isolation: isolate;
`;

export const Canvas = styled.main`
  position: relative;
  isolation: isolate;
  max-width: 1240px;
  margin: 0 auto;
  padding: 36px 32px 0;
  box-sizing: content-box;

  &:focus {
    outline: none;
  }

  @media ${({ theme }) => theme.breakpoints.sm} {
    padding: 24px 14px 0;
  }
`;

export const SkipLink = styled.a`
  position: absolute;
  top: -100px;
  left: 16px;
  z-index: 200;
  padding: 10px 18px;
  border-radius: var(--radius-sm);
  font-size: 15px;
  font-weight: 600;
  background: ${({ theme }) => theme.colors.accent1};
  color: ${({ theme }) => theme.colors.onAccent};

  &:focus {
    top: 12px;
    color: ${({ theme }) => theme.colors.onAccent};
  }
`;
