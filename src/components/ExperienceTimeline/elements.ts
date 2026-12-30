'use client';

import styled from "styled-components";

export const Body = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.9fr);
  gap: 20px 32px;
  padding: 30px var(--pad) 34px;

  @media ${({ theme }) => theme.breakpoints.sm} {
    grid-template-columns: minmax(0, 1fr);
    padding: 22px var(--pad) 24px;
  }
`;

export const Role = styled.h3`
  margin: 0;
  font-size: 22px;
  font-weight: 500;
  line-height: 1.2;
  letter-spacing: -0.025em;
  color: ${({ theme }) => theme.colors.primary1};
`;

export const Company = styled.p`
  margin: 8px 0 0;
  font-size: 15px;
  line-height: 1.55;
  color: ${({ theme }) => theme.colors.text};
`;

export const List = styled.ul`
  margin: 0;
  padding: 0;

  li {
    position: relative;
    padding-left: 22px;
    font-size: 15.5px;
    line-height: 1.55;
    color: ${({ theme }) => theme.colors.text};
  }
  li + li {
    margin-top: 8px;
  }
  li::before {
    content: "";
    position: absolute;
    left: 0;
    top: 0.75em;
    width: 10px;
    height: 1px;
    background: ${({ theme }) => theme.colors.accentText};
  }
`;
