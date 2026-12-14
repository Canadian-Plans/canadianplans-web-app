import { describe, expect, it } from 'vitest';
import { parseChatMarkdown, parseInline, safeChatHref } from './markdown';

describe('safeChatHref', () => {
  it('keeps same-site paths, site URLs, mail and phone links', () => {
    expect(safeChatHref('/mobile-plans')).toBe('/mobile-plans');
    expect(safeChatHref('https://canadianplans.com/guides/x?a=1')).toBe('/guides/x?a=1');
    expect(safeChatHref('mailto:info@canadianplans.com')).toBe('mailto:info@canadianplans.com');
    expect(safeChatHref('tel:+17786823771')).toBe('tel:+17786823771');
  });
  it('drops other targets', () => {
    for (const href of [
      'javascript:alert(1)',
      '//evil.example/x',
      'https://evil.example/',
      'http://canadianplans.com/',
      'data:text/html,hi',
      'https://canadianplans.com.evil.example/',
    ]) {
      expect(safeChatHref(href)).toBeUndefined();
    }
  });
});

describe('parseInline', () => {
  it('reads bold text and links, and keeps unsafe link labels as text', () => {
    expect(parseInline('See **this** [plan](/mobile-plans) or [here](https://x.example).')).toEqual(
      [
        { type: 'text', value: 'See ' },
        { type: 'strong', value: 'this' },
        { type: 'text', value: ' ' },
        { type: 'link', value: 'plan', href: '/mobile-plans' },
        { type: 'text', value: ' or here.' },
      ],
    );
  });
  it('never returns HTML, only text values', () => {
    expect(parseInline('<img src=x onerror=alert(1)>')).toEqual([
      { type: 'text', value: '<img src=x onerror=alert(1)>' },
    ]);
  });
});

describe('parseChatMarkdown', () => {
  it('reads a table with its lead-in paragraph', () => {
    const blocks = parseChatMarkdown(
      'Here are the plans:\n\n| Plan | Price |\n|---|---:|\n| **Basic** | $25 |\n| Plus | $35 |',
    );
    expect(blocks).toEqual([
      { type: 'paragraph', content: [{ type: 'text', value: 'Here are the plans:' }] },
      {
        type: 'table',
        head: [[{ type: 'text', value: 'Plan' }], [{ type: 'text', value: 'Price' }]],
        rows: [
          [[{ type: 'strong', value: 'Basic' }], [{ type: 'text', value: '$25' }]],
          [[{ type: 'text', value: 'Plus' }], [{ type: 'text', value: '$35' }]],
        ],
      },
    ]);
  });
  it('reads lists, headings and line breaks', () => {
    expect(
      parseChatMarkdown('## Steps\n1. Order\n2. Activate\n\n- a\n- b\nline one\nline two'),
    ).toEqual([
      { type: 'heading', content: [{ type: 'text', value: 'Steps' }] },
      {
        type: 'list',
        ordered: true,
        items: [[{ type: 'text', value: 'Order' }], [{ type: 'text', value: 'Activate' }]],
      },
      {
        type: 'list',
        ordered: false,
        items: [[{ type: 'text', value: 'a' }], [{ type: 'text', value: 'b' }]],
      },
      {
        type: 'paragraph',
        content: [
          { type: 'text', value: 'line one' },
          { type: 'break' },
          { type: 'text', value: 'line two' },
        ],
      },
    ]);
  });
});
