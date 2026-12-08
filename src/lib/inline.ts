export type InlinePart =
  | { type: 'text'; value: string }
  | { type: 'code'; value: string }
  | { type: 'bold'; parts: InlinePart[] }
  | { type: 'link'; value: string; href: string };

const token = /`([^`]+)`|\*\*(.+?)\*\*|\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g;

/** Split short presentation text into text, code, bold and link parts without allowing HTML. Bold may contain code. */
export function inlineParts(text: string): InlinePart[] {
  const parts: InlinePart[] = [];
  let last = 0;
  for (const match of text.matchAll(token)) {
    if (match.index > last) parts.push({ type: 'text', value: text.slice(last, match.index) });
    if (match[1] !== undefined) parts.push({ type: 'code', value: match[1] });
    else if (match[2] !== undefined) parts.push({ type: 'bold', parts: inlineParts(match[2]) });
    else parts.push({ type: 'link', value: match[3], href: match[4] });
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push({ type: 'text', value: text.slice(last) });
  return parts;
}
