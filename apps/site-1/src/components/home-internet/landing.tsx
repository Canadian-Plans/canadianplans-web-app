import type { InternetProvince } from '@content/home-internet';
import { internetLandingShared, internetProvincePlanCards } from '@content/home-internet-landing';
import type { LandingKitPage } from '@content/landing-kit';
import { LandingKitPageShell } from '@/components/landing-kit/page';
import { PlanCards } from '@/components/landing-kit/landing';

/** A province page shows every plan sold there, with internet first and then TV bundles. */
export function InternetLanding({
  page,
  province,
}: {
  page: LandingKitPage;
  province: InternetProvince;
}) {
  return (
    <LandingKitPageShell
      shared={internetLandingShared}
      page={page}
      plans={
        <PlanCards cards={internetProvincePlanCards(province)} label={page.plans.cardsLabel} />
      }
    />
  );
}
