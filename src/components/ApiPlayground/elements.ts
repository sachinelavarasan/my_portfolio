'use client';

import styled from "styled-components";
import { alpha } from "../../styles/colors";

export const Intro = styled.p`
  margin: 0;
  padding: 0 var(--pad) 40px;
  max-width: 760px;
  font-size: 17px;
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.text};
`;

export const Panel = styled.div`
  display: grid;
  grid-template-columns: 340px minmax(0, 1fr);
  overflow: hidden;
  border-top: 1px solid ${({ theme }) => theme.colors.border};

  @media ${({ theme }) => theme.breakpoints.lg} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const EndpointList = styled.ul`
  margin: 0;
  padding: 20px calc(var(--pad) - 12px);
  border-right: 1px solid ${({ theme }) => theme.colors.border};

  @media ${({ theme }) => theme.breakpoints.lg} {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    border-right: none;
    border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  }
  @media ${({ theme }) => theme.breakpoints.sm} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const EndpointButton = styled.button`
  display: grid;
  grid-template-columns: 44px minmax(0, 1fr);
  align-items: baseline;
  gap: 0 8px;
  width: 100%;
  padding: 9px 12px;
  border: none;
  border-radius: var(--radius-sm);
  text-align: left;
  background: transparent;
  cursor: pointer;
  transition: background 0.2s ease;

  .path {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 13px;
    color: ${({ theme }) => theme.colors.primary1};
    overflow-wrap: anywhere;
  }
  .hint {
    grid-column: 2;
    font-family: ${({ theme }) => theme.fonts.main};
    font-size: 12.5px;
    color: ${({ theme }) => theme.colors.text};
  }
  &:hover:not(:disabled) {
    background: ${({ theme }) => alpha(theme.colors.accentText, 8)};
  }
  &[aria-pressed="true"] {
    background: ${({ theme }) => alpha(theme.colors.accentText, 16)};
  }
`;

export const Method = styled.span<{ $method: "GET" | "POST" }>`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 12px;
  font-weight: 500;
  color: ${({ $method }) => ($method === "GET" ? "var(--ok)" : "var(--warn)")};
`;

export const Workspace = styled.form`
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: 28px;

  @media ${({ theme }) => theme.breakpoints.lg} {
    padding: 24px var(--pad) 32px;
  }
`;

export const RequestBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

export const RequestUrl = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex: 1 1 220px;
  min-width: 0;
  min-height: 42px;
  padding: 8px 14px;
  border-radius: var(--radius-sm);
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 13px;
  color: ${({ theme }) => theme.colors.primary1};
  background: ${({ theme }) => theme.colors.background2};
  border: 1px solid ${({ theme }) => theme.colors.border};

  span:last-child {
    overflow-wrap: anywhere;
  }
`;

export const ToolButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 42px;
  padding: 0 14px;
  border-radius: var(--radius-sm);
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 13px;
  font-weight: 500;
  background: transparent;
  color: ${({ theme }) => theme.colors.primary1};
  border: 1px solid ${({ theme }) => theme.colors.border};
  cursor: pointer;

  &:hover {
    border-color: ${({ theme }) => theme.colors.accentText};
  }
`;

export const SendButton = styled(ToolButton)`
  justify-content: center;
  min-width: 112px;
  background: var(--primary);
  color: var(--on-primary);
  border-color: var(--primary);

  &:hover:not(:disabled) {
    background: color-mix(in srgb, var(--primary) 84%, var(--heading));
  }
  &:disabled {
    opacity: 0.65;
    cursor: not-allowed;
  }

  @media ${({ theme }) => theme.breakpoints.sm} {
    flex: 1;
  }
`;

export const ContactFields = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  margin-top: 16px;

  .wide {
    grid-column: 1 / -1;
  }

  @media ${({ theme }) => theme.breakpoints.sm} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const Field = styled.label`
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 14px;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.primary1};

  input,
  textarea {
    width: 100%;
    padding: 10px 12px;
    border-radius: var(--radius-sm);
    font-family: ${({ theme }) => theme.fonts.main};
    font-size: 16px; /* smaller makes iOS zoom in on focus */
    font-weight: 400;
    color: ${({ theme }) => theme.colors.primary1};
    background: ${({ theme }) => theme.colors.background2};
    border: 1px solid ${({ theme }) => alpha(theme.colors.accentText, 50)};
    resize: vertical;
  }
  input:focus-visible,
  textarea:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.accentText};
    outline-offset: 1px;
  }
`;

export const Honeypot = styled.div`
  position: absolute;
  left: -9999px;
  width: 1px;
  height: 1px;
  overflow: hidden;
`;

export const FormNote = styled.p`
  grid-column: 1 / -1;
  margin: 0;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.text};
`;

export const ResponseMeta = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 16px;
  min-height: 28px;
  margin: 16px 0 8px;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 12.5px;
  color: ${({ theme }) => theme.colors.text};
`;

export const Status = styled.span<{ $ok: boolean }>`
  font-weight: 500;
  color: ${({ $ok }) => ($ok ? "var(--ok)" : "var(--bad)")};
`;

export const Output = styled.pre`
  flex: 1;
  height: 340px;
  min-height: 340px;
  max-height: 340px;
  margin: 0;
  padding: 16px;
  overflow: auto;
  border-radius: var(--radius-sm);
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 13px;
  line-height: 1.6;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  color: ${({ theme }) => theme.colors.text};
  background: ${({ theme }) => theme.colors.background2};
  border: 1px solid ${({ theme }) => theme.colors.border};
`;

export const Placeholder = styled.span`
  font-family: ${({ theme }) => theme.fonts.main};
  font-size: 14.5px;
`;

export const Token = styled.span<{ $kind: "key" | "string" | "literal" }>`
  color: ${({ $kind, theme }) =>
    $kind === "key" ? theme.colors.accentText : $kind === "string" ? "var(--ok)" : "var(--warn)"};
`;
