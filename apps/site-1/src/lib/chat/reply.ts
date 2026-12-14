import { z } from 'zod';

/**
 * Reads the n8n chat answers defensively: anything unexpected becomes a
 * bounded, plain shape so the widget never trusts the response blindly.
 */
export interface ChatReply {
  readonly segments: string[];
  readonly callback: boolean;
}
export interface ChatStatus {
  readonly status: string;
  readonly step: string;
}

const MAX_SEGMENTS = 6;
const MAX_SEGMENT = 4000;
const CALLBACK_MARK = /\n?\s*\[\[callback\]\]\s*$/i;

const recordSchema = z.record(z.string(), z.unknown());

function record(value: unknown): Record<string, unknown> | undefined {
  const parsed = recordSchema.safeParse(Array.isArray(value) ? value[0] : value);
  return parsed.success ? parsed.data : undefined;
}

export function parseChatReply(body: unknown): ChatReply | undefined {
  const data = record(body);
  if (!data) return undefined;
  let callback = data.callback === true;
  let segments: string[] = [];
  if (Array.isArray(data.segments)) {
    segments = data.segments.filter((s): s is string => typeof s === 'string');
  } else if (typeof data.output === 'string') {
    segments = [data.output];
  }
  segments = segments
    .map((segment) => {
      if (CALLBACK_MARK.test(segment)) callback = true;
      return segment.replace(CALLBACK_MARK, '').trim().slice(0, MAX_SEGMENT);
    })
    .filter(Boolean)
    .slice(0, MAX_SEGMENTS);
  if (segments.length === 0) return undefined;
  return { segments, callback };
}

export function parseChatStatus(body: unknown): ChatStatus | undefined {
  const data = record(body);
  if (!data || typeof data.status !== 'string' || !data.status.trim()) return undefined;
  const step = typeof data.step === 'string' ? data.step.trim().slice(0, 60) : '';
  return { status: data.status.trim().slice(0, 200), step };
}

/** How long the typing dots show before a message, so longer text takes longer. */
export function typingDelay(text: string): number {
  return Math.round(Math.min(2200, Math.max(600, 350 + text.length * 9)));
}
