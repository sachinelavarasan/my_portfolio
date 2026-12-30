'use client';

import styled from "styled-components";

export const FieldCanvas = styled.canvas`
  position: fixed;
  top: 0;
  left: 0;
  z-index: -1;
  width: 100%;
  height: 100vh;
  /* full height even while a phone's address bar is showing, so it never resizes mid-scroll */
  height: 100lvh;
  pointer-events: none;
`;
