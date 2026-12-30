'use client';

import styled from "styled-components";
import { alpha } from "../../styles/colors";

export const Dialog = styled.dialog`
  width: min(620px, calc(100vw - 24px));
  max-width: none;
  margin: 12vh auto auto;
  padding: 0;
  overflow: hidden;
  border-radius: var(--radius);
  color: ${({ theme }) => theme.colors.primary1};
  background: ${({ theme }) => theme.colors.background1};
  border: 1px solid ${({ theme }) => theme.colors.border};
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.4);

  &::backdrop {
    background: rgba(5, 6, 5, 0.62);
    backdrop-filter: blur(3px);
  }

  .content {
    position: relative;
  }

  @media ${({ theme }) => theme.breakpoints.sm} {
    margin-top: 12px;
  }
`;

export const CloseButton = styled.button`
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border: none;
  border-radius: var(--radius-sm);
  background: ${({ theme }) => theme.colors.background1};
  color: ${({ theme }) => theme.colors.text};
  cursor: pointer;

  &:hover {
    color: ${({ theme }) => theme.colors.primary1};
  }
`;

export const SearchRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  height: 56px;
  padding: 0 56px 0 18px;
  color: ${({ theme }) => theme.colors.text};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};

  input {
    flex: 1;
    min-width: 0;
    height: 100%;
    border: none;
    outline: none; /* the dialog's only field, always focused; the caret shows it */
    background: transparent;
    font-family: ${({ theme }) => theme.fonts.main};
    font-size: 16px;
    color: ${({ theme }) => theme.colors.primary1};
  }
  input::placeholder {
    color: ${({ theme }) => theme.colors.text};
    opacity: 1;
  }
`;

export const Options = styled.ul`
  max-height: min(380px, 50vh);
  margin: 0;
  padding: 8px;
  overflow-y: auto;

  &:empty {
    display: none;
  }
`;

export const Option = styled.li`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 11px 12px;
  border-radius: var(--radius-sm);
  font-size: 15px;
  cursor: pointer;

  svg {
    flex-shrink: 0;
    color: ${({ theme }) => theme.colors.accentText};
  }
  small {
    margin-left: auto;
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 12.5px;
    color: ${({ theme }) => theme.colors.text};
  }
  &[aria-selected="true"] {
    background: ${({ theme }) => alpha(theme.colors.accentText, 16)};
  }
`;

export const Empty = styled.p`
  margin: 0;
  padding: 28px 18px;
  text-align: center;
  font-size: 15px;
  color: ${({ theme }) => theme.colors.text};
`;

export const Hint = styled.p`
  margin: 0;
  padding: 10px 18px;
  font-size: 12.5px;
  color: ${({ theme }) => theme.colors.text};
  border-top: 1px solid ${({ theme }) => theme.colors.border};
`;

export const Screen = styled.div`
  height: min(380px, 50vh);
  padding: 18px 48px 8px 18px;
  overflow-y: auto;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 13px;
  line-height: 1.65;
`;

export const ScreenLine = styled.div`
  white-space: pre-wrap;
  overflow-wrap: anywhere;
`;

export const Prompt = styled.span`
  color: ${({ theme }) => theme.colors.accentText};
`;

export const TerminalForm = styled.form`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 18px 12px;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 13px;

  input {
    flex: 1;
    min-width: 0;
    padding: 6px 0;
    border: none;
    outline: none;
    background: transparent;
    font-family: inherit;
    font-size: 16px;
    color: ${({ theme }) => theme.colors.primary1};
  }
`;
