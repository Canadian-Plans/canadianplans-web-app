import { CpPlanCard } from '@canadian-plans/ui/canadian-plans';
import {
  internetOrderHref,
  internetPlansByProvince,
  type InternetProvince,
} from '@content/home-internet';

/** A province's plans, each linking straight to that plan in /order. */
export function InternetPlanCards({ province }: { province: InternetProvince }) {
  return (
    <div className="cp-internet-speed-cards">
      {internetPlansByProvince[province].map((plan) => (
        <CpPlanCard
          key={plan.id}
          content={plan}
          variant="internet"
          featured={plan.badge !== undefined}
          href={internetOrderHref(province, plan)}
        />
      ))}
    </div>
  );
}
