import { CalendarDays, GraduationCap } from "lucide-react";
import { Card } from "../common/Card";
import type { EducationData } from "../../types/portfolio";

interface EducationSectionProps {
  education: EducationData;
}

/**
 * Displays academic background and graduation timeline.
 */
export function EducationSection({ education }: EducationSectionProps) {
  return (
    <Card>
      <h2 className="text-lg font-bold flex items-center gap-2 mb-3">
        <GraduationCap className="w-5 h-5 shrink-0" />
        <span>{education.title}</span>
      </h2>
      <p className="text-sm font-bold mb-2">{education.degree}</p>
      <div className="text-xs text-neutral-500 dark:text-neutral-400 flex items-center gap-2">
        <CalendarDays className="w-4 h-4 shrink-0" />
        <span>{education.period}</span>
      </div>
    </Card>
  );
}
