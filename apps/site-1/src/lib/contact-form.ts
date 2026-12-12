import { websiteContactMessageSchema } from '@canadian-plans/crm-contracts';
import { z } from 'zod';
import { contactCopy } from '@content/contact';

export interface ContactMessageInput {
  readonly name: string;
  readonly email: string;
  readonly topic: string;
  readonly reference: string;
  readonly message: string;
}
export type ContactMessageErrors = Partial<Record<keyof ContactMessageInput, string>>;

export const contactIdentitySchema = z.object({
  name: z.string().trim().min(1).max(160),
  email: z.string().trim().pipe(z.email().max(254)),
});

export function validateContactMessage(input: ContactMessageInput): ContactMessageErrors {
  const errors: ContactMessageErrors = {};
  const copy = contactCopy.errors;
  if (!contactIdentitySchema.shape.name.safeParse(input.name).success) errors.name = copy.name;
  if (!contactIdentitySchema.shape.email.safeParse(input.email).success) errors.email = copy.email;
  const reference = input.reference.trim();
  if (reference && !websiteContactMessageSchema.shape.reference.safeParse(reference).success)
    errors.reference = copy.reference;
  if (!websiteContactMessageSchema.shape.topic.safeParse(input.topic).success)
    errors.topic = copy.topic;
  if (!websiteContactMessageSchema.shape.message.safeParse(input.message).success)
    errors.message = copy.message;
  return errors;
}
