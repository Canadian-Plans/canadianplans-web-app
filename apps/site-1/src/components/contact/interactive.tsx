'use client';

import { useRef, useState, type FormEvent } from 'react';
import {
  FormField,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Textarea,
} from '@canadian-plans/ui';
import { CpButton } from '@canadian-plans/ui/canadian-plans';
import { contactCopy, contactTopics } from '@content/contact';
import { sendContactMessage } from '@/app/(contact)/actions';
import {
  validateContactMessage,
  type ContactMessageInput,
  type ContactMessageErrors,
} from '@/lib/contact-form';
import { useHumanChallenge } from '@/components/shared/human-challenge';

const empty: ContactMessageInput = { name: '', email: '', topic: '', reference: '', message: '' };

export function ContactMessageForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<ContactMessageErrors>({});
  const [feedback, setFeedback] = useState('');
  const [sending, setSending] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const pending = useRef(false);
  const submission = useRef<string | undefined>(undefined);
  const { run, challenge } = useHumanChallenge();
  const copy = contactCopy.message;

  function update(field: keyof ContactMessageInput, value: string) {
    if (pending.current) return;
    submission.current = undefined;
    setValues((old) => ({ ...old, [field]: value }));
    setErrors((old) => ({ ...old, [field]: undefined }));
    setFeedback('');
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    setFeedback('');
    const nextErrors = validateContactMessage(values);
    setErrors(nextErrors);
    const firstError = Object.keys(nextErrors)[0];
    if (firstError) {
      form.current?.querySelector<HTMLElement>(`#contact-${firstError}`)?.focus();
      return;
    }
    pending.current = true;
    setSending(true);
    const idempotencyKey = (submission.current ??= crypto.randomUUID());
    try {
      const result = await run('lead-save', (turnstileToken) =>
        sendContactMessage({ input: values, idempotencyKey, turnstileToken }),
      );
      if (result.ok) {
        submission.current = undefined;
        setValues(empty);
        setFeedback(copy.result);
      } else {
        setFeedback('message' in result ? result.message : copy.failed);
      }
    } finally {
      pending.current = false;
      setSending(false);
    }
  }

  return (
    <form
      ref={form}
      id="message-us"
      className="cp-contact-message"
      method="post"
      noValidate
      onSubmit={submit}
      aria-labelledby="contact-message-title"
    >
      <h2 id="contact-message-title">{copy.title}</h2>
      <p className="cp-contact-required">{copy.required}</p>
      <fieldset className="cp-contact-fields" disabled={sending}>
        <FormField id="contact-name" label={copy.name.label} error={errors.name}>
          <Input
            name="name"
            value={values.name}
            onChange={(e) => update('name', e.target.value)}
            placeholder={copy.name.placeholder}
            required
            maxLength={160}
            autoComplete="name"
          />
        </FormField>
        <FormField id="contact-email" label={copy.email.label} error={errors.email}>
          <Input
            name="email"
            type="email"
            value={values.email}
            onChange={(e) => update('email', e.target.value)}
            placeholder={copy.email.placeholder}
            required
            maxLength={254}
            autoComplete="email"
          />
        </FormField>
        <Select
          name="topic"
          required
          disabled={sending}
          value={values.topic}
          onValueChange={(value) => update('topic', value)}
        >
          <FormField id="contact-topic" label={copy.topic.label} error={errors.topic}>
            <SelectTrigger>
              <SelectValue placeholder={copy.topic.placeholder} />
            </SelectTrigger>
          </FormField>
          <SelectContent className="cp-design">
            {contactTopics.map((topic) => (
              <SelectItem key={topic.value} value={topic.value}>
                {topic.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <FormField id="contact-reference" label={copy.reference.label} error={errors.reference}>
          <Input
            name="reference"
            value={values.reference}
            onChange={(e) => update('reference', e.target.value)}
            placeholder={copy.reference.placeholder}
            maxLength={80}
          />
        </FormField>
        <div className="cp-contact-message-field">
          <FormField id="contact-message" label={copy.message.label} error={errors.message}>
            <Textarea
              name="message"
              value={values.message}
              onChange={(e) => update('message', e.target.value)}
              placeholder={copy.message.placeholder}
              required
              maxLength={4000}
            />
          </FormField>
        </div>
      </fieldset>
      <p className="cp-contact-caution">
        {copy.caution} <a href={copy.privacy.href}>{copy.privacy.label}</a>
      </p>
      {challenge}
      <CpButton type="submit" scale="large" disabled={sending}>
        {sending ? copy.sending : copy.submit}
      </CpButton>
      <p role="status" className={feedback ? 'cp-contact-feedback' : 'sr-only'}>
        {feedback}
      </p>
    </form>
  );
}
