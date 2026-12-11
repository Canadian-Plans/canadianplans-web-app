import { CpButton } from '@canadian-plans/ui/canadian-plans';
import type { LandingLink } from '@content/landing-kit';
import './final-audience-steps.css';

export interface FinalAudienceStepsContent {
  readonly title: string;
  readonly description: string;
  readonly primary: LandingLink;
  readonly secondary: LandingLink;
  readonly cards: readonly {
    readonly label: string;
    readonly screenLabel: string;
    readonly screenTitle: string;
    readonly options: readonly string[];
    readonly screenAction: string;
    readonly title: string;
    readonly description: string;
    readonly color: 'white' | 'mint' | 'blue';
  }[];
}

export function FinalAudienceSteps({ copy }: { copy: FinalAudienceStepsContent }) {
  return (
    <section
      className="cp-final-audience-steps"
      id="how-it-works"
      aria-labelledby="arrival-audience-steps-title"
    >
      <div className="cp-figma-container">
        <header>
          <h2 id="arrival-audience-steps-title">{copy.title}</h2>
          <p>{copy.description}</p>
        </header>
        <ol className="cp-final-audience-step-grid">
          {copy.cards.map((step) => (
            <li key={step.label} data-tone={step.color}>
              <span className="cp-final-audience-step-number">{step.label}</span>
              <div className="cp-final-audience-step-phone" aria-hidden="true">
                <span>{step.screenLabel}</span>
                <strong>{step.screenTitle}</strong>
                {step.options.map((option) => (
                  <span key={option}>{option}</span>
                ))}
                <span>{step.screenAction}</span>
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
        <div className="cp-final-audience-step-actions">
          <CpButton asChild tone="white">
            <a href={copy.primary.href}>{copy.primary.label}</a>
          </CpButton>
          <CpButton asChild tone="white">
            <a href={copy.secondary.href}>{copy.secondary.label}</a>
          </CpButton>
        </div>
      </div>
    </section>
  );
}
