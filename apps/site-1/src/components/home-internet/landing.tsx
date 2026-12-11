import type { InternetProvince } from '@content/home-internet';
import {
  internetLandingShared,
  internetProvinceCards,
  internetProvincePlanCards,
  internetProvinceSelector,
} from '@content/home-internet-landing';
import type { LandingKitPage } from '@content/landing-kit';
import { LandingKitPageShell } from '@/components/landing-kit/page';
import { PlanCards } from '@/components/landing-kit/landing';

/**
 * Home internet on the category landing kit: the overview page shows one card per province
 * (each opens that province's page); a province page shows every plan sold there, internet
 * first, then TV bundles, each button straight into /order.
 */
export function InternetLanding({
  page,
  province,
}: {
  page: LandingKitPage;
  province?: InternetProvince;
}) {
  return (
    <LandingKitPageShell
      shared={internetLandingShared}
      page={page}
      plans={
        province ? (
          <PlanCards cards={internetProvincePlanCards(province)} label={page.plans.cardsLabel} />
        ) : (
          <>
            <div className="cp-final-province-panel">
              <div className="cp-final-province-map-slot">
                <span>{internetProvinceSelector.mapPlaceholder}</span>
              </div>
              <div className="cp-final-province-copy">
                <div>
                  <p>{internetProvinceSelector.title}</p>
                  <h3>{internetProvinceSelector.heading}</h3>
                  <p>{internetProvinceSelector.description}</p>
                </div>
                <ul className="cp-final-province-legend">
                  <li>{internetProvinceSelector.available}</li>
                  <li>{internetProvinceSelector.outside}</li>
                </ul>
              </div>
            </div>
            <nav aria-label={internetProvinceSelector.title} className="cp-final-province-links">
              {internetProvinceCards.map((card) => (
                <a key={card.id} href={card.href}>
                  <strong>{card.name}</strong>
                  <span>{card.action} →</span>
                </a>
              ))}
            </nav>
            <PlanCards cards={internetProvinceCards} label={page.plans.cardsLabel} asLink />
          </>
        )
      }
    />
  );
}
