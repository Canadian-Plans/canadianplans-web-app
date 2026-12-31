'use server';

import {
  BackendError,
  createIdentityUploadRequestSchema,
  submitLeadIdentityRequestSchema,
  websiteBotTokenSchema,
  type WebsiteBotProof,
} from '@canadian-plans/crm-contracts';
import { orderFlowContent } from '@content/order-forms';
import { verificationContent } from '@content/verification';
import { getBackendClient } from '@/lib/backendClient';
import { readOrderDraft, writeOrderDraft, type OrderDraft } from './draft';
import { readIdentityGrant } from './identity-grant';

const copy = orderFlowContent.identity;

interface IdentityInput extends WebsiteBotProof {
  grant: string;
  data: unknown;
}

type Failure = { ok: false; message: string; retryable?: boolean };

async function authorize(input: IdentityInput) {
  if (!websiteBotTokenSchema.safeParse(input.turnstileToken).success) {
    return { ok: false, message: verificationContent.failed, retryable: true } as const;
  }
  const draft = await readOrderDraft();
  const identity = draft && readIdentityGrant(input.grant, draft.idempotencyKey);
  return draft && identity
    ? ({ ok: true, leadId: identity.leadId, draft } as const)
    : ({ ok: false, message: copy.expired } as const);
}

function failure(error: unknown): Failure {
  if (error instanceof BackendError) {
    if (error.code === 'document_verification_failed')
      return { ok: false, message: copy.invalidFile, retryable: false };
    if (error.code === 'validation_error') return { ok: false, message: copy.invalid };
    if (error.code === 'feature_not_ready' || error.code === 'identity_limit_reached') {
      return { ok: false, message: copy.unavailable };
    }
    if (error.code === 'lead_not_found') return { ok: false, message: copy.expired };
    if (error.code === 'upload_not_found' || error.code === 'upload_expired')
      return { ok: false, message: copy.unavailable, retryable: false };
  }
  return { ok: false, message: copy.unavailable, retryable: true };
}

export async function createLicenceUpload(input: IdentityInput) {
  const auth = await authorize(input);
  if (!auth.ok) return auth;
  const parsed = createIdentityUploadRequestSchema.safeParse(input.data);
  if (!parsed.success) return { ok: false, message: copy.invalidFile } as const;
  try {
    const intent = await getBackendClient().leads.createIdentityUpload(auth.leadId, parsed.data, {
      turnstileToken: input.turnstileToken,
    });
    return { ok: true, intent } as const;
  } catch (error) {
    return failure(error);
  }
}

async function clearPendingIdentity(draft: OrderDraft, grant: string) {
  if (draft.pendingIdentity === grant)
    await writeOrderDraft({ ...draft, pendingIdentity: undefined });
}

export async function finishIdentityLater(grant: string) {
  const draft = await readOrderDraft();
  if (draft) await clearPendingIdentity(draft, grant);
}

export async function submitIdentity(input: IdentityInput) {
  const auth = await authorize(input);
  if (!auth.ok) return auth;
  const parsed = submitLeadIdentityRequestSchema.safeParse(input.data);
  if (!parsed.success) return { ok: false, message: copy.invalid } as const;
  try {
    await getBackendClient().leads.submitIdentity(auth.leadId, parsed.data, {
      turnstileToken: input.turnstileToken,
    });
    await clearPendingIdentity(auth.draft, input.grant);
    return { ok: true } as const;
  } catch (error) {
    return failure(error);
  }
}
