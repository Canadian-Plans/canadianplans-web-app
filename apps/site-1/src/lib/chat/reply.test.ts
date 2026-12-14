import { describe, expect, it } from 'vitest';
import { parseChatReply, parseChatStatus, typingDelay } from './reply';

describe('parseChatReply', () => {
  it('reads segments and the callback flag', () => {
    expect(parseChatReply({ output: 'x', segments: ['Hi', 'Table'], callback: true })).toEqual({
      segments: ['Hi', 'Table'],
      callback: true,
    });
  });
  it('falls back to output and strips a trailing callback marker', () => {
    expect(parseChatReply([{ output: 'Happy to help.\n[[callback]]' }])).toEqual({
      segments: ['Happy to help.'],
      callback: true,
    });
  });
  it('bounds the number and length of segments and drops non-strings', () => {
    const reply = parseChatReply({ segments: [1, ...Array(9).fill('a'.repeat(5000))] });
    expect(reply?.segments).toHaveLength(6);
    expect(reply?.segments[0]).toHaveLength(4000);
  });
  it('rejects empty or malformed answers', () => {
    expect(parseChatReply(null)).toBeUndefined();
    expect(parseChatReply('text')).toBeUndefined();
    expect(parseChatReply({ segments: ['  '] })).toBeUndefined();
  });
});

describe('parseChatStatus', () => {
  it('reads a status line and step', () => {
    expect(
      parseChatStatus({ status: ' Let me check. ', step: 'Checking plans…', lookup: 'plans' }),
    ).toEqual({
      status: 'Let me check.',
      step: 'Checking plans…',
    });
  });
  it('returns nothing when there is no lookup message', () => {
    expect(parseChatStatus({ status: null, lookup: null })).toBeUndefined();
  });
});

describe('typingDelay', () => {
  it('grows with length within bounds', () => {
    expect(typingDelay('hi')).toBe(600);
    expect(typingDelay('a'.repeat(100))).toBe(1250);
    expect(typingDelay('a'.repeat(5000))).toBe(2200);
  });
});
