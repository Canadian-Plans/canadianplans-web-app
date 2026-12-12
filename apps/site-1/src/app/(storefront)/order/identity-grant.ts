import 'server-only';
import { createCipheriv, createDecipheriv, createHmac, randomBytes } from 'node:crypto';
import { z } from 'zod';

import { getBackendConfig } from '@/backend.config';

const GRANT_TTL_MS = 60 * 60 * 1000;
const grantSchema = z.object({
  leadId: z.uuid(),
  reference: z.string().min(1).max(160),
  expiresAt: z.number().int(),
});

// Keep advisor verification as the default until the online consent is released.
export function onlineIdentityEnabled() {
  return process.env['SITE_1_ONLINE_IDENTITY'] === 'true';
}

function key() {
  return createHmac('sha256', getBackendConfig().serviceCredential)
    .update('canadian-plans:order-identity:v1')
    .digest();
}

/** Only an order successfully created by this storefront can receive a grant. */
export function issueIdentityGrant(leadId: string, reference: string, draftKey: string): string {
  const nonce = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', key(), nonce);
  // A grant only works with the browser's current httpOnly order cookie.
  cipher.setAAD(Buffer.from(draftKey));
  const data = cipher.update(
    JSON.stringify({ leadId, reference, expiresAt: Date.now() + GRANT_TTL_MS }),
  );
  return Buffer.concat([nonce, data, cipher.final(), cipher.getAuthTag()]).toString('base64url');
}

export function readIdentityGrant(grant: string, draftKey: string) {
  if (!onlineIdentityEnabled()) return undefined;
  if (typeof grant !== 'string' || !/^[A-Za-z0-9_-]{60,512}$/.test(grant)) return undefined;
  try {
    const bytes = Buffer.from(grant, 'base64url');
    const decipher = createDecipheriv('aes-256-gcm', key(), bytes.subarray(0, 12));
    decipher.setAAD(Buffer.from(draftKey));
    decipher.setAuthTag(bytes.subarray(-16));
    const value = Buffer.concat([decipher.update(bytes.subarray(12, -16)), decipher.final()]);
    const decoded = grantSchema.safeParse(JSON.parse(value.toString('utf8')));
    if (decoded.success && decoded.data.expiresAt > Date.now()) return decoded.data;
  } catch {
    // Invalid and expired grants are intentionally indistinguishable.
  }
  return undefined;
}
