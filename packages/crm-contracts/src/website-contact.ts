import { z } from 'zod';

export const websiteContactTopicSchema = z.enum([
  'general',
  'sim',
  'mobile',
  'internet',
  'documents',
  'verification',
]);

export const websiteContactTopics = {
  general: 'General question',
  sim: 'Pre-arrival SIM / eSIM',
  mobile: 'Mobile plans',
  internet: 'Home internet / installation',
  documents: 'Documents',
  verification: 'Verify a call',
} as const satisfies Record<z.infer<typeof websiteContactTopicSchema>, string>;

export const websiteContactMessageSchema = z.strictObject({
  kind: z.literal('website_contact'),
  topic: websiteContactTopicSchema,
  reference: z.string().trim().min(1).max(80).optional(),
  message: z.string().trim().min(1).max(4000),
});
