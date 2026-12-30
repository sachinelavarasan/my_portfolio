import { ReactNode } from "react";

import { Header, Footer } from "..";
import { CommandPalette } from "../CommandPalette";
import { NeedleField } from "../NeedleField";
import { Wire } from "../Wire";
import { Canvas, Page, SkipLink } from "./elements";

interface LayoutProps {
  children: ReactNode;
  hasBlog: boolean;
}

export const Layout = ({ children, hasBlog }: LayoutProps) => {
  return (
      <Page>
        <NeedleField />
        <SkipLink href="#main-content">Skip to content</SkipLink>
        <Header hasBlog={hasBlog} />
        <Canvas id="main-content" tabIndex={-1}>
          <Wire />
          {children}
        </Canvas>
        <Footer />
        <CommandPalette hasBlog={hasBlog} />
      </Page>
  );
};
