import { CpButton, type CpCtaBandContent } from '@canadian-plans/ui/canadian-plans';

export function FinalFrameCallout({ content }: { content: CpCtaBandContent }) {
  return (
    <section className="cp-final-frame-callout">
      <h2>{content.title}</h2>
      <p>{content.subtitle}</p>
      <div>
        <CpButton asChild tone="white">
          <a href={content.primary.href}>{content.primary.label}</a>
        </CpButton>
        {content.secondary ? (
          <CpButton asChild tone="outline-inverse">
            <a href={content.secondary.href}>{content.secondary.label}</a>
          </CpButton>
        ) : null}
      </div>
    </section>
  );
}
