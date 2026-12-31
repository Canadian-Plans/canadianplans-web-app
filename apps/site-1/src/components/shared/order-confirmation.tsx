'use client';
import {
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '@canadian-plans/ui';
import { CpButton } from '@canadian-plans/ui/canadian-plans';
import { orderConfirmationCopy as copy } from '@content/order-confirmation';
type Props =
  | { kind: 'saved'; reference: string; email?: string; identitySent?: boolean }
  | { kind: 'missing' }
  | { kind: 'preview'; onBack: () => void };
/** Shared presentation; preview can never carry a server order reference or claim a send. */
export function OrderConfirmation(props: Props) {
  if (props.kind === 'preview')
    return (
      <Card className="cp-order-preview-confirmation">
        <CardHeader>
          <CardTitle>
            <h1 id="order-preview-title" tabIndex={-1}>
              {copy.preview.heading}
            </h1>
          </CardTitle>
          <CardDescription>{copy.preview.description}</CardDescription>
        </CardHeader>
        <CardContent>
          <CpButton onClick={props.onBack}>{copy.preview.back}</CpButton>
        </CardContent>
      </Card>
    );
  if (props.kind === 'missing')
    return (
      <Card>
        <CardHeader>
          <CardTitle>
            <h2 className="text-xl">{copy.missing.heading}</h2>
          </CardTitle>
          <CardDescription>{copy.missing.description}</CardDescription>
        </CardHeader>
      </Card>
    );
  return (
    <Card className="cp-order-confirmation">
      <CardHeader>
        <span className="cp-order-confirmation-icon" aria-hidden="true">
          ✓
        </span>
        <CardTitle asChild>
          <h1>{copy.saved.heading}</h1>
        </CardTitle>
        <CardDescription>{copy.saved.description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="cp-order-reference">
          <p className="text-sm">{copy.saved.referenceLabel}</p>
          <p className="text-2xl font-semibold" data-testid="order-reference">
            {props.reference}
          </p>
        </div>
        {props.email ? <p className="text-sm">{copy.saved.email(props.email)}</p> : null}
        {props.identitySent ? (
          <p role="status" className="text-sm">
            {copy.saved.identityReceived}
          </p>
        ) : null}
        <section className="space-y-2">
          <h2>{copy.saved.nextTitle}</h2>
          <ol className="cp-order-next-steps">
            {copy.saved.nextSteps.map(([title, description], index) => (
              <li key={title}>
                <span aria-hidden="true">{index + 1}</span>
                <div>
                  <strong>{title}</strong>
                  <p>{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
        <div className="flex flex-wrap items-center gap-4">
          <Button asChild>
            <a href={copy.saved.track.href}>{copy.saved.track.label}</a>
          </Button>
          <a href={copy.saved.home.href} className="cp-order-text-action">
            {copy.saved.home.label}
          </a>
        </div>
        <a href={copy.saved.help.href} className="cp-order-text-action">
          {copy.saved.help.label}
        </a>
      </CardContent>
    </Card>
  );
}
