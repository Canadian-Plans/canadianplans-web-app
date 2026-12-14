/**
 * A deliberately small Markdown reader for Mahim's replies. It returns plain
 * data that React renders as elements, so model output is never injected as
 * HTML. Supported: paragraphs, line breaks, **bold**, links to safe targets,
 * bullet and numbered lists, simple headings and pipe tables.
 */
export type ChatInline =
  | { type: 'text'; value: string }
  | { type: 'strong'; value: string }
  | { type: 'link'; value: string; href: string }
  | { type: 'break' };

export type ChatBlock =
  | { type: 'paragraph'; content: ChatInline[] }
  | { type: 'heading'; content: ChatInline[] }
  | { type: 'list'; ordered: boolean; items: ChatInline[][] }
  | { type: 'table'; head: ChatInline[][]; rows: ChatInline[][][] };

const SITE_HOSTS = new Set(['canadianplans.com', 'www.canadianplans.com']);

/** Same-site paths, the site's own https URLs, and mail/phone links only. */
export function safeChatHref(raw: string): string | undefined {
  const href = raw.trim();
  if (/^\/(?!\/)[^\s\\]*$/.test(href)) return href;
  if (/^mailto:[^\s@]+@[^\s@]+$/i.test(href)) return href;
  if (/^tel:\+?[0-9 ()-]{6,20}$/i.test(href)) return href;
  try {
    const url = new URL(href);
    if (url.protocol === 'https:' && SITE_HOSTS.has(url.hostname)) {
      return `${url.pathname}${url.search}${url.hash}`;
    }
  } catch {
    /* Not a URL: rendered as text. */
  }
  return undefined;
}

const INLINE = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;

export function parseInline(text: string): ChatInline[] {
  const out: ChatInline[] = [];
  const push = (value: string) => {
    if (!value) return;
    const last = out.at(-1);
    if (last?.type === 'text') last.value += value;
    else out.push({ type: 'text', value });
  };
  let index = 0;
  for (const match of text.matchAll(INLINE)) {
    push(text.slice(index, match.index));
    const [whole, bold, label, target] = match;
    if (bold !== undefined) out.push({ type: 'strong', value: bold });
    else if (label !== undefined && target !== undefined) {
      const href = safeChatHref(target);
      if (href) out.push({ type: 'link', value: label, href });
      else push(label);
    }
    index = match.index + whole.length;
  }
  push(text.slice(index));
  return out;
}

function cells(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim());
}

const DIVIDER = /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/;
const BULLET = /^\s*[-*•]\s+(.*)$/;
const NUMBERED = /^\s*\d+[.)]\s+(.*)$/;
const HEADING = /^\s*#{1,6}\s+(.*)$/;

export function parseChatMarkdown(source: string): ChatBlock[] {
  const lines = source.replace(/\r\n?/g, '\n').split('\n');
  const blocks: ChatBlock[] = [];
  let paragraph: string[] = [];
  const flush = () => {
    if (paragraph.length === 0) return;
    const content: ChatInline[] = [];
    paragraph.forEach((line, i) => {
      if (i > 0) content.push({ type: 'break' });
      content.push(...parseInline(line));
    });
    blocks.push({ type: 'paragraph', content });
    paragraph = [];
  };
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i] ?? '';
    if (!line.trim()) {
      flush();
      continue;
    }
    const next = lines[i + 1] ?? '';
    if (line.includes('|') && DIVIDER.test(next)) {
      flush();
      const head = cells(line).map(parseInline);
      const rows: ChatInline[][][] = [];
      i += 2;
      while (i < lines.length && (lines[i] ?? '').includes('|') && (lines[i] ?? '').trim()) {
        rows.push(cells(lines[i] ?? '').map(parseInline));
        i++;
      }
      i--;
      blocks.push({ type: 'table', head, rows });
      continue;
    }
    const heading = HEADING.exec(line);
    if (heading) {
      flush();
      blocks.push({ type: 'heading', content: parseInline(heading[1] ?? '') });
      continue;
    }
    const bullet = BULLET.exec(line);
    const numbered = bullet ? null : NUMBERED.exec(line);
    if (bullet || numbered) {
      flush();
      const ordered = Boolean(numbered);
      const item = parseInline((bullet ?? numbered)?.[1] ?? '');
      const last = blocks.at(-1);
      if (last?.type === 'list' && last.ordered === ordered) last.items.push(item);
      else blocks.push({ type: 'list', ordered, items: [item] });
      continue;
    }
    paragraph.push(line.trim());
  }
  flush();
  return blocks;
}
