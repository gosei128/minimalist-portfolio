import { Info } from "lucide-react";
import { Card } from "../common/Card";
import type { AboutData } from "../../types/portfolio";

interface AboutSectionProps {
  about: AboutData;
}

/**
 * Displays the personal bio / about section.
 */
export function AboutSection({ about }: AboutSectionProps) {
  return (
    <Card>
      <h2 className="text-lg font-bold flex items-center gap-2 mb-3">
        <Info className="w-5 h-5 shrink-0" />
        <span>{about.title}</span>
      </h2>
      <div className="space-y-4 text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
        {about.paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </Card>
  );
}
