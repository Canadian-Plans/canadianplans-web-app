import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import { PlanFinderProvider } from '@/components/shared/plan-finder-provider';
import { MobileLanding } from './landing';

it('renders one credit-check guide link beside the mobile FAQ without changing the question', () => {
  const html = renderToStaticMarkup(
    React.createElement(PlanFinderProvider, { children: React.createElement(MobileLanding) }),
  );
  const guideHref = '/guides/credit-check-phone-plan-canada';
  const faq = html.split('<section id="faq"')[1]?.split('</section>')[0];
  expect(html.split(`href="${guideHref}"`)).toHaveLength(2);
  expect(faq).toContain(
    `href="${guideHref}" class="underline">guide to phone plan credit checks</a>.`,
  );
  expect(faq).toContain('Is a credit check required?');
});
