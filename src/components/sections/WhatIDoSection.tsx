import { Briefcase, Database, Globe, Smartphone } from "lucide-react";
import { Card } from "../common/Card";
import type { WhatIDoData, WhatIDoIconName } from "../../types/portfolio";

interface WhatIDoSectionProps {
  whatIDo: WhatIDoData;
}

const ITEM_ICONS: Record<WhatIDoIconName, typeof Globe> = {
  globe: Globe,
  smartphone: Smartphone,
  database: Database,
};

/**
 * Displays core development services/capabilities in the sidebar.
 */
export function WhatIDoSection({ whatIDo }: WhatIDoSectionProps) {
  return (
    <Card>
      <h2 className="text-lg font-bold flex items-center gap-2 mb-3">
        <Briefcase className="w-5 h-5 shrink-0" />
        <span>{whatIDo.title}</span>
      </h2>

      <div className="flex flex-col gap-2.5">
        {whatIDo.items.map((item) => {
          const Icon = ITEM_ICONS[item.icon];
          return (
            <div
              key={item.title}
              className="flex items-start gap-3 p-2.5 rounded-lg border border-neutral-200 dark:border-[#414144] bg-neutral-50/60 dark:bg-[#1a1a1e]"
            >
              <div className="w-8 h-8 rounded-md border border-neutral-200 dark:border-[#414144] bg-white dark:bg-[#131316] flex items-center justify-center shrink-0 mt-0.5">
                <Icon className="w-4 h-4 text-neutral-700 dark:text-neutral-300" />
              </div>

              <div className="min-w-0">
                <h3 className="text-xs sm:text-sm font-semibold leading-tight">
                  {item.title}
                </h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                  {item.subtitle}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
