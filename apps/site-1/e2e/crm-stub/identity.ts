import { randomUUID } from 'node:crypto';
import {
  createIdentityUploadRequestSchema,
  createUploadIntentResponseSchema,
  submitLeadIdentityRequestSchema,
  submitLeadIdentityResponseSchema,
} from '@canadian-plans/crm-contracts';

import { header, parseBody, reply, StubError, type StubRequest } from './http';
import { state } from './state';
import { openUpload, verifyUpload } from './uploads';

function submittedMobileLead(request: StubRequest, leadId: string) {
  if (!header(request, 'x-turnstile-token')?.startsWith('e2e.identity-submit.')) {
    throw new StubError(403, 'caller_forbidden');
  }
  const lead = state.leads.get(leadId);
  if (!lead?.submittedAt || lead.leadType !== 'mobility') {
    throw new StubError(404, 'lead_not_found');
  }
  return lead;
}

export function createIdentityUpload(request: StubRequest, leadId: string) {
  submittedMobileLead(request, leadId);
  const body = parseBody(request, createIdentityUploadRequestSchema);
  const intent = openUpload({ leadId, documentType: 'drivers_licence', ...body });
  return reply(201, createUploadIntentResponseSchema, { ...intent, requestId: request.requestId });
}

export function submitIdentity(request: StubRequest, leadId: string) {
  const lead = submittedMobileLead(request, leadId);
  const body = parseBody(request, submitLeadIdentityRequestSchema);
  if (body.idType === 'drivers_licence') {
    const file = lead.files.find(({ id }) => id === body.uploadId);
    if (!file) {
      const upload = state.uploads.get(body.uploadId);
      if (upload?.documentType !== 'drivers_licence') throw new StubError(404, 'upload_not_found');
      lead.files.push(verifyUpload(body.uploadId, lead.id, body.checksumSha256));
    }
  }
  return reply(201, submitLeadIdentityResponseSchema, {
    identity: { id: randomUUID(), idType: body.idType, createdAt: new Date().toISOString() },
    requestId: request.requestId,
  });
}
