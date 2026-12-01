import { Card } from "../common/Card";
import type { EducationData } from "../../types/portfolio";

interface EducationSectionProps {
  education: EducationData;
  isDark: boolean;
}

/**
 * Displays academic background and graduation timeline.
 */
export function EducationSection({ education, isDark }: EducationSectionProps) {
  return (
    <Card>
      <h2 className="text-lg font-bold flex items-center gap-2 mb-3">
        <img
          src={
            isDark
              ? "/assets/images/graduation-cap-light.png"
              : "/assets/images/graduation-cap-dark.png"
          }
          alt=""
          className="w-5 h-5"
        />
        <span>{education.title}</span>
      </h2>
      <p className="text-sm font-bold mb-2">{education.degree}</p>
      <div className="text-xs text-neutral-500 dark:text-neutral-400 flex items-center gap-2">
        <img src="/assets/images/calendar-days.png" alt="" className="w-4 h-4 dark:invert" />
        <span>{education.period}</span>
      </div>
    </Card>
  );
}
