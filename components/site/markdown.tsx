import { Fragment, type ReactNode } from "react";

// Approved copy carries inline links as [text](url). Render them live; everything else is plain text.
const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

export function md(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(LINK)) {
    if (match.index === undefined) continue;
    if (match.index > last) out.push(text.slice(last, match.index));
    out.push(<a key={`${match.index}-${match[2]}`} href={match[2]} rel="noopener noreferrer">{match[1]}</a>);
    last = match.index + match[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function Md({ text }: { text: string }) {
  return <>{md(text).map((node, i) => <Fragment key={i}>{node}</Fragment>)}</>;
}
