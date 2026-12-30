import { ReactNode } from "react";

import Theme from "../../styles/theme";
import { NotesShell } from "../../components/Notes/NotesShell";

export default function BlogLayout({ children }: { children: ReactNode }) {
  return (
    <Theme>
      <NotesShell>{children}</NotesShell>
    </Theme>
  );
}
