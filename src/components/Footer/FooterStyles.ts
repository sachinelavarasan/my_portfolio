'use client';

import styled from "styled-components"

export const FooterWrapper = styled.footer`
  /* solid, so the needles stay out from behind the text */
  border-top: 1px solid var(--border);
  background: var(--page);
  max-width: 1240px;
  margin: var(--wire-gap) auto 0;
  padding: 28px 32px 36px;
  box-sizing: content-box;

  @media ${props => props.theme.breakpoints.sm} {
    padding: 24px 14px 32px;
  }
`

export const FooterRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;

  @media ${props => props.theme.breakpoints.sm} {
    flex-direction: column;
    align-items: flex-start;
  }
`

export const Slogan = styled.p`
  margin: 0;
  font-size: 16px;
  line-height: 1.5;
  color: ${props => props.theme.colors.primary1};
`

export const SocialContainer = styled.div`
  display: flex;
  gap: 8px;
`

export const SocialIcon = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: var(--radius-sm);
  color: ${props => props.theme.colors.text};
  border: 1px solid ${props => props.theme.colors.border};
  transition: color 0.15s ease, border-color 0.15s ease;

  &:hover {
    color: ${props => props.theme.colors.accentText};
    border-color: ${props => props.theme.colors.accentText};
  }
`

export const Copyright = styled.p`
  margin: 20px 0 0;
  font-family: ${props => props.theme.fonts.mono};
  font-size: 13px;
  color: ${props => props.theme.colors.text};
`
