'use client';

import { useRef, useState, type FormEvent } from 'react';
import {
  createIdentityUploadRequestSchema,
  isValidDateOfBirth,
  isValidSin,
  type LeadIdentityType,
  type SubmitLeadIdentityRequest,
} from '@canadian-plans/crm-contracts';
import { Button, Card, CardContent, FormField, Input } from '@canadian-plans/ui';
import { orderFlowContent, orderFormContent } from '@content/order-forms';
import { useHumanChallenge } from '@/components/shared/human-challenge';
import { sha256Hex } from '@/lib/file-checksum';

import { createLicenceUpload, finishIdentityLater, submitIdentity } from './identity-actions';

const copy = orderFlowContent.identity;

function sinDigits(value: string): string {
  return value.replace(/[ -]/g, '');
}

export function IdentityForm({
  grant,
  onComplete,
}: {
  grant: string;
  onComplete: (sent: boolean) => void;
}) {
  const human = useHumanChallenge();
  const [method, setMethod] = useState<LeadIdentityType>('drivers_licence');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string>();
  const [validFields, setValidFields] = useState({ licence: false, sin: false, birthDate: false });
  const fileInput = useRef<HTMLInputElement>(null);
  const sinInput = useRef<HTMLInputElement>(null);
  const dobInput = useRef<HTMLInputElement>(null);
  const inFlight = useRef(false);
  // Keep the checked upload across a transient finalization failure so a retry
  // finalizes the same file. Nothing is saved to browser storage.
  const uploaded = useRef<{ file: File; uploadId: string; checksumSha256: string }>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    setError(undefined);
    inFlight.current = true;
    setBusy(true);
    try {
      let data: SubmitLeadIdentityRequest;
      if (method === 'sin') {
        const sin = sinDigits(sinInput.current?.value ?? '');
        const dateOfBirth = dobInput.current?.value ?? '';
        if (!isValidSin(sin)) {
          setError(copy.invalidSin);
          sinInput.current?.focus();
          return;
        }
        if (!isValidDateOfBirth(dateOfBirth)) {
          setError(orderFormContent.errors.dateOfBirth);
          dobInput.current?.focus();
          return;
        }
        data = { idType: 'sin', sin, dateOfBirth, creditCheckConsent: true };
      } else {
        const file = fileInput.current?.files?.[0];
        const fileDetails = createIdentityUploadRequestSchema.safeParse({
          contentType: file?.type,
          sizeBytes: file?.size,
        });
        if (!file || !fileDetails.success) {
          setError(copy.invalidFile);
          fileInput.current?.focus();
          return;
        }
        if (uploaded.current?.file !== file) {
          const checksumSha256 = await sha256Hex(file);
          const response = await human.run('identity-submit', (turnstileToken) =>
            createLicenceUpload({ grant, data: fileDetails.data, turnstileToken }),
          );
          if (!response.ok) {
            setError(response.message);
            return;
          }
          const { intent } = response;
          const put = await fetch(intent.url, {
            method: intent.method,
            headers: intent.headers,
            body: file,
            credentials: 'omit',
            redirect: 'error',
            signal: AbortSignal.timeout(60000),
          });
          if (!put.ok) {
            setError(copy.unavailable);
            return;
          }
          uploaded.current = { file, uploadId: intent.uploadId, checksumSha256 };
        }
        const { uploadId, checksumSha256 } = uploaded.current;
        data = { idType: 'drivers_licence', uploadId, checksumSha256, creditCheckConsent: true };
      }
      const result = await human.run('identity-submit', (turnstileToken) =>
        submitIdentity({ grant, data, turnstileToken }),
      );
      if (result.ok) {
        onComplete(true);
        return;
      }
      if ('retryable' in result && !result.retryable) uploaded.current = null;
      setError(result.message);
    } catch {
      setError(copy.unavailable);
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  }

  async function finishLater() {
    if (inFlight.current) return;
    inFlight.current = true;
    setBusy(true);
    try {
      await finishIdentityLater(grant);
      onComplete(false);
    } catch {
      setError(copy.unavailable);
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  }

  return (
    <div className="cp-order-identity space-y-6">
      <header>
        <h1>{copy.title}</h1>
        <p>{copy.description}</p>
      </header>
      <Card>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5">
            {human.challenge}
            <fieldset disabled={busy} className="space-y-5">
              <legend className="sr-only">{copy.title}</legend>
              <div className="cp-order-options">
                {(
                  [
                    ['drivers_licence', copy.licence],
                    ['sin', copy.sin],
                  ] as const
                ).map(([value, label]) => (
                  <label key={value} className="cp-order-option">
                    <input
                      type="radio"
                      name="identity-method"
                      value={value}
                      checked={method === value}
                      onChange={() => {
                        setMethod(value);
                        setError(undefined);
                        setValidFields({ licence: false, sin: false, birthDate: false });
                        uploaded.current = null;
                      }}
                    />
                    {label}
                  </label>
                ))}
              </div>
              {method === 'drivers_licence' ? (
                <FormField id="order-licence" label={copy.licence} hint={copy.licenceHint}>
                  <Input
                    ref={fileInput}
                    type="file"
                    accept="application/pdf,image/jpeg,image/png,image/webp"
                    data-order-field-valid={validFields.licence || undefined}
                    onChange={(event) => {
                      const file = event.currentTarget.files?.[0];
                      const valid = createIdentityUploadRequestSchema.safeParse({
                        contentType: file?.type,
                        sizeBytes: file?.size,
                      }).success;
                      setValidFields((current) => ({ ...current, licence: valid }));
                    }}
                  />
                </FormField>
              ) : (
                <div className="cp-order-field-grid">
                  <FormField id="order-sin" label={copy.sin} hint={copy.sinHint}>
                    <Input
                      ref={sinInput}
                      type="password"
                      inputMode="numeric"
                      autoComplete="off"
                      maxLength={11}
                      data-order-field-valid={validFields.sin || undefined}
                      onChange={(event) => {
                        const valid = isValidSin(sinDigits(event.currentTarget.value));
                        setValidFields((current) => ({ ...current, sin: valid }));
                      }}
                    />
                  </FormField>
                  <FormField id="order-sin-dob" label={orderFormContent.fields.dateOfBirth.label}>
                    <Input
                      ref={dobInput}
                      type="date"
                      autoComplete="bday"
                      data-order-field-valid={validFields.birthDate || undefined}
                      onChange={(event) => {
                        const valid = isValidDateOfBirth(event.currentTarget.value);
                        setValidFields((current) => ({ ...current, birthDate: valid }));
                      }}
                    />
                  </FormField>
                </div>
              )}
              <p className="text-sm">{copy.consent}</p>
            </fieldset>
            {error ? (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            ) : null}
            <div className="flex flex-wrap gap-3">
              <Button type="submit" disabled={busy}>
                {busy ? copy.submitting : copy.submit}
              </Button>
              <Button type="button" variant="outline" disabled={busy} onClick={finishLater}>
                {copy.later}
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">{copy.laterNote}</p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
