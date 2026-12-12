'use server';

import { idempotencyKeySchema, websiteContactMessageSchema } from '@canadian-plans/crm-contracts';
import { z } from 'zod';
import { getBackendClient } from '@/lib/backendClient';
import { contactIdentitySchema } from '@/lib/contact-form';
import { siteConfig } from '@/site.config';

const requestSchema = z.object({
  input: contactIdentitySchema.extend({
    topic: websiteContactMessageSchema.shape.topic,
    reference: z.string().trim().max(80),
    message: websiteContactMessageSchema.shape.message,
  }),
  idempotencyKey: idempotencyKeySchema,
  turnstileToken: z.string().min(1).max(2048),
});

export async function sendContactMessage(request: unknown) {
  const parsed = requestSchema.safeParse(request);
  if (!parsed.success) return { ok: false as const, code: 'invalid' as const };
  const { input, idempotencyKey, turnstileToken } = parsed.data;
  try {
    await getBackendClient().leads.create(
      {
        leadType: 'contact_message',
        contact: { fullName: input.name, email: input.email },
        form: {
          schemaVersion: 1,
          payload: {
            kind: 'website_contact',
            topic: input.topic,
            message: input.message,
            ...(input.reference ? { reference: input.reference } : {}),
          },
        },
        consentVersion: siteConfig.legal.consentVersion,
        submit: true,
      },
      { idempotencyKey, turnstileToken },
    );
    return { ok: true as const };
  } catch {
    return { ok: false as const, code: 'unavailable' as const };
  }
}
