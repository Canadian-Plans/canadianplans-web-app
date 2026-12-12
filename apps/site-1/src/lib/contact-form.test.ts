import { beforeEach, describe, expect, it, vi } from 'vitest';
import { sendContactMessage } from '@/app/(contact)/actions';
import { validateContactMessage, type ContactMessageInput } from './contact-form';

const { create } = vi.hoisted(() => ({ create: vi.fn() }));
vi.mock('@/lib/backendClient', () => ({ getBackendClient: () => ({ leads: { create } }) }));

const input: ContactMessageInput = {
  name: 'Example Visitor',
  email: 'visitor@example.test',
  topic: 'general',
  reference: '',
  message: 'Can you help?',
};
const proof = { idempotencyKey: 'retry-contact-id-1', turnstileToken: 'synthetic-proof' };

beforeEach(() => {
  create.mockReset();
});

describe('contact form', () => {
  it('requires a valid name, email, topic and message but allows an empty reference', () => {
    expect(validateContactMessage(input)).toEqual({});
    expect(
      Object.keys(
        validateContactMessage({
          ...input,
          name: '',
          email: 'bad address',
          topic: 'unknown',
          message: ' ',
          reference: 'x'.repeat(81),
        }),
      ),
    ).toEqual(['name', 'email', 'reference', 'topic', 'message']);
  });

  it('submits the validated enquiry with the same retry key and fresh human proof', async () => {
    await expect(
      sendContactMessage({ input: { ...input, reference: ' CP-123 ' }, ...proof }),
    ).resolves.toEqual({ ok: true });
    expect(create).toHaveBeenCalledWith(
      expect.objectContaining({
        leadType: 'contact_message',
        submit: true,
        consentVersion: expect.any(String),
        contact: { fullName: input.name, email: input.email },
        form: {
          schemaVersion: 1,
          payload: {
            kind: 'website_contact',
            topic: 'general',
            message: input.message,
            reference: 'CP-123',
          },
        },
      }),
      proof,
    );
  });

  it('rejects invalid action calls, and reports a failed CRM submission without reflecting personal data', async () => {
    await expect(sendContactMessage({ input: { ...input, email: 42 }, ...proof })).resolves.toEqual(
      { ok: false, code: 'invalid' },
    );
    expect(create).not.toHaveBeenCalled();
    create.mockRejectedValueOnce(new Error('synthetic CRM error'));
    await expect(sendContactMessage({ input, ...proof })).resolves.toEqual({
      ok: false,
      code: 'unavailable',
    });
  });
});
