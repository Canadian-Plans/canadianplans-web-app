'use client';

import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { chatCopy as copy } from '@content/chat';
import { contactTopics } from '@content/contact';
import { sendContactMessage } from '@/app/(contact)/actions';
import { validateContactMessage, type ContactMessageErrors } from '@/lib/contact-form';
import { parseChatMarkdown, type ChatBlock, type ChatInline } from '@/lib/chat/markdown';
import { parseChatReply, parseChatStatus, typingDelay } from '@/lib/chat/reply';
import { useHumanChallenge } from './human-challenge';
import './mahim-chat.css';

/**
 * Mahim, the website chat assistant. Replies come from the n8n workflow
 * "Canadian Plans website chat"; the AI there has no tools and writes nothing.
 * The widget only renders when NEXT_PUBLIC_CHAT_URL is set. A callback request
 * goes through the site's own contact action and human check, never through n8n.
 */
const CHAT_URL = process.env.NEXT_PUBLIC_CHAT_URL;
const STATUS_URL = process.env.NEXT_PUBLIC_CHAT_STATUS_URL;
const SESSION_KEY = 'cp-chat-session';
const MAX_INPUT = 500;

interface ChatMessage {
  id: number;
  from: 'bot' | 'user';
  text: string;
  kind?: 'status' | 'error' | 'callback';
}

function isHiddenPath(pathname: string): boolean {
  return pathname === '/studio' || pathname.startsWith('/studio/') || pathname.startsWith('/dev/');
}

function sessionId(): string {
  try {
    const existing = sessionStorage.getItem(SESSION_KEY);
    if (existing) return existing;
    const created = crypto.randomUUID();
    sessionStorage.setItem(SESSION_KEY, created);
    return created;
  } catch {
    return crypto.randomUUID();
  }
}

async function postJson(url: string, body: unknown, timeoutMs: number): Promise<unknown> {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!response.ok) throw new Error(`chat_${response.status}`);
  return response.json();
}

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

function Inline({ items }: { items: ChatInline[] }) {
  return items.map((item, i) => {
    switch (item.type) {
      case 'strong':
        return <strong key={i}>{item.value}</strong>;
      case 'link':
        return (
          <a key={i} href={item.href}>
            {item.value}
          </a>
        );
      case 'break':
        return <br key={i} />;
      default:
        return <span key={i}>{item.value}</span>;
    }
  });
}

function Blocks({ blocks }: { blocks: ChatBlock[] }): ReactNode {
  return blocks.map((block, i) => {
    switch (block.type) {
      case 'heading':
        return (
          <p key={i} className="cp-chat-heading">
            <Inline items={block.content} />
          </p>
        );
      case 'list': {
        const items = block.items.map((item, j) => (
          <li key={j}>
            <Inline items={item} />
          </li>
        ));
        return block.ordered ? <ol key={i}>{items}</ol> : <ul key={i}>{items}</ul>;
      }
      case 'table':
        return (
          <div
            key={i}
            className="cp-chat-table"
            role="region"
            aria-label={copy.tableLabel}
            tabIndex={0}
          >
            <table>
              <thead>
                <tr>
                  {block.head.map((cell, j) => (
                    <th key={j} scope="col">
                      <Inline items={cell} />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, j) => (
                  <tr key={j}>
                    {row.map((cell, k) => (
                      <td key={k}>
                        <Inline items={cell} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      default:
        return (
          <p key={i}>
            <Inline items={block.content} />
          </p>
        );
    }
  });
}

function CallbackForm({ onDone, onCancel }: { onDone: () => void; onCancel: () => void }) {
  const c = copy.callback;
  const [values, setValues] = useState({ name: '', email: '', topic: 'general', message: '' });
  const [errors, setErrors] = useState<ContactMessageErrors>({});
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState('');
  const submission = useRef<string | undefined>(undefined);
  const { run, challenge } = useHumanChallenge();

  function update(field: keyof typeof values, value: string) {
    submission.current = undefined;
    setValues((old) => ({ ...old, [field]: value }));
    setErrors((old) => ({ ...old, [field]: undefined }));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const input = { ...values, reference: '' };
    const found = validateContactMessage(input);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    setSending(true);
    setFeedback('');
    const idempotencyKey = (submission.current ??= crypto.randomUUID());
    try {
      const result = await run('lead-save', (turnstileToken) =>
        sendContactMessage({ input, idempotencyKey, turnstileToken }),
      );
      if (result.ok) onDone();
      else setFeedback('message' in result ? result.message : c.failed);
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="cp-chat-callback" onSubmit={submit} noValidate aria-label={c.title}>
      <p className="cp-chat-heading">{c.title}</p>
      <p className="cp-chat-muted">{c.description}</p>
      <fieldset disabled={sending}>
        <label>
          {c.name}
          <input
            value={values.name}
            onChange={(e) => update('name', e.target.value)}
            maxLength={160}
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name ? <span className="cp-chat-error">{errors.name}</span> : null}
        </label>
        <label>
          {c.email}
          <input
            type="email"
            value={values.email}
            onChange={(e) => update('email', e.target.value)}
            maxLength={254}
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email ? <span className="cp-chat-error">{errors.email}</span> : null}
        </label>
        <label>
          {c.topic}
          <select value={values.topic} onChange={(e) => update('topic', e.target.value)}>
            {contactTopics.map((topic) => (
              <option key={topic.value} value={topic.value}>
                {topic.label}
              </option>
            ))}
          </select>
        </label>
        <label>
          {c.message}
          <textarea
            value={values.message}
            onChange={(e) => update('message', e.target.value)}
            maxLength={4000}
            rows={3}
            aria-invalid={Boolean(errors.message)}
          />
          {errors.message ? <span className="cp-chat-error">{errors.message}</span> : null}
        </label>
      </fieldset>
      {challenge}
      {feedback ? (
        <p className="cp-chat-error" role="alert">
          {feedback}
        </p>
      ) : null}
      <div className="cp-chat-callback-actions">
        <button type="submit" className="cp-chat-primary" disabled={sending}>
          {sending ? c.sending : c.submit}
        </button>
        <button type="button" className="cp-chat-link" onClick={onCancel} disabled={sending}>
          {c.cancel}
        </button>
      </div>
    </form>
  );
}

export function MahimChat() {
  const pathname = usePathname();
  if (!CHAT_URL || isHiddenPath(pathname)) return null;
  return <MahimChatPanel chatUrl={CHAT_URL} />;
}

function MahimChatPanel({ chatUrl }: { chatUrl: string }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 0, from: 'bot', text: copy.greeting },
  ]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [loader, setLoader] = useState<string | null>(null);
  const [callbackOpen, setCallbackOpen] = useState(false);
  const nextId = useRef(1);
  const mounted = useRef(true);
  const log = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight, behavior: 'smooth' });
  }, [messages, loader, callbackOpen]);

  useEffect(() => {
    if (open) field.current?.focus();
  }, [open]);

  const add = useCallback((message: Omit<ChatMessage, 'id'>) => {
    if (!mounted.current) return;
    const id = nextId.current++;
    setMessages((old) => [...old, { ...message, id }]);
  }, []);

  async function send(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault();
    const text = input.trim().slice(0, MAX_INPUT);
    if (!text || busy) return;
    setInput('');
    setBusy(true);
    setCallbackOpen(false);
    add({ from: 'user', text });
    setLoader(copy.typing);
    const session = sessionId();
    let answered = false;
    const reply = postJson(
      chatUrl,
      { action: 'sendMessage', sessionId: session, chatInput: text },
      60000,
    );
    // The instant preview says what Mahim is looking up while the answer is prepared.
    const preview = STATUS_URL
      ? postJson(STATUS_URL, { message: text }, 4000)
          .then(async (body) => {
            const status = parseChatStatus(body);
            if (!status || answered) return;
            await wait(typingDelay(status.status));
            if (answered || !mounted.current) return;
            add({ from: 'bot', text: status.status, kind: 'status' });
            setLoader(status.step || copy.thinking);
          })
          .catch(() => undefined)
      : Promise.resolve();
    try {
      const parsed = parseChatReply(await reply);
      await preview;
      answered = true;
      if (!parsed) throw new Error('chat_empty');
      for (const [index, segment] of parsed.segments.entries()) {
        if (!mounted.current) return;
        setLoader(copy.typing);
        await wait(index === 0 ? Math.min(900, typingDelay(segment)) : typingDelay(segment));
        add({ from: 'bot', text: segment });
      }
      if (parsed.callback) add({ from: 'bot', text: copy.callback.open, kind: 'callback' });
    } catch {
      answered = true;
      add({ from: 'bot', text: copy.error, kind: 'error' });
    } finally {
      if (mounted.current) {
        setLoader(null);
        setBusy(false);
      }
    }
  }

  return (
    <div className="cp-chat" data-open={open}>
      {open ? (
        <section className="cp-chat-panel" role="dialog" aria-label={copy.launcher}>
          <header className="cp-chat-header">
            <span className="cp-chat-avatar" aria-hidden="true">
              M
            </span>
            <span className="cp-chat-title">
              <strong>{copy.name}</strong>
              <span>{copy.subtitle}</span>
            </span>
            <button
              type="button"
              className="cp-chat-close"
              onClick={() => setOpen(false)}
              aria-label={copy.close}
            >
              ×
            </button>
          </header>
          <div className="cp-chat-log" ref={log} aria-live="polite" aria-relevant="additions">
            <p className="cp-chat-notice">
              {copy.notice} <a href={copy.privacy.href}>{copy.privacy.label}</a>
            </p>
            {messages.map((message) =>
              message.kind === 'callback' ? (
                callbackOpen ? null : (
                  <button
                    key={message.id}
                    type="button"
                    className="cp-chat-chip"
                    onClick={() => setCallbackOpen(true)}
                  >
                    {message.text}
                  </button>
                )
              ) : (
                <div
                  key={message.id}
                  className="cp-chat-bubble"
                  data-from={message.from}
                  data-kind={message.kind}
                >
                  {message.from === 'user' ? (
                    <p>{message.text}</p>
                  ) : (
                    <Blocks blocks={parseChatMarkdown(message.text)} />
                  )}
                </div>
              ),
            )}
            {callbackOpen ? (
              <CallbackForm
                onCancel={() => setCallbackOpen(false)}
                onDone={() => {
                  setCallbackOpen(false);
                  setMessages((old) => old.filter((m) => m.kind !== 'callback'));
                  add({ from: 'bot', text: copy.callback.done });
                }}
              />
            ) : null}
            {loader ? (
              <div className="cp-chat-loader" role="status">
                <span className="cp-chat-dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className={loader === copy.typing ? 'sr-only' : 'cp-chat-shimmer'}>
                  {loader}
                </span>
              </div>
            ) : null}
          </div>
          <form className="cp-chat-input" onSubmit={send}>
            <label className="sr-only" htmlFor="cp-chat-message">
              {copy.inputLabel}
            </label>
            <textarea
              id="cp-chat-message"
              ref={field}
              rows={1}
              value={input}
              maxLength={MAX_INPUT}
              placeholder={copy.placeholder}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  void send();
                }
              }}
            />
            <button type="submit" className="cp-chat-primary" disabled={busy || !input.trim()}>
              {copy.send}
            </button>
          </form>
        </section>
      ) : null}
      <button
        type="button"
        className="cp-chat-launcher"
        aria-expanded={open}
        aria-label={open ? copy.close : copy.launcher}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? '×' : <span aria-hidden="true">💬</span>}
        {open ? null : <span className="cp-chat-launcher-label">{copy.launcher}</span>}
      </button>
    </div>
  );
}
