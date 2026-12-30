import { ReactNode } from "react";

import { Token } from "./elements";

const TOKEN = /("(?:\\.|[^"\\])*")(\s*:)?|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/g;

// Colours JSON as React text nodes, so response content is never treated as HTML.
export const JsonView = ({ value }: { value: unknown }) => {
  const text = JSON.stringify(value, null, 2);
  const nodes: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(TOKEN)) {
    const index = match.index ?? 0;
    const [full, quoted, colon] = match;
    const token = quoted ?? full;
    const kind = quoted ? (colon ? "key" : "string") : "literal";
    nodes.push(text.slice(last, index), <Token key={index} $kind={kind}>{token}</Token>, colon ?? "");
    last = index + full.length;
  }
  nodes.push(text.slice(last));
  return <>{nodes}</>;
};
