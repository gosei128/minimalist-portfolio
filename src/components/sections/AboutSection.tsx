import { Card } from "../common/Card";
import type { AboutData } from "../../types/portfolio";

interface AboutSectionProps {
  about: AboutData;
  isDark: boolean;
}

/**
 * Displays the personal bio / about section.
 */
export function AboutSection({ about, isDark }: AboutSectionProps) {
  return (
    <Card>
      <h2 className="text-lg font-bold flex items-center gap-2 mb-3">
        <img
          src={isDark ? "/assets/images/info-light.png" : "/assets/images/info-dark.png"}
          alt=""
          className="w-5 h-5"
        />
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
