import { Layers } from "lucide-react";
import { Card } from "../common/Card";
import type { TechStackCategory } from "../../types/portfolio";

interface TechStackSectionProps {
  categories: TechStackCategory[];
}

/**
 * Displays categorized technology stack badges.
 */
export function TechStackSection({ categories }: TechStackSectionProps) {
  return (
    <Card>
      <h2 className="text-lg font-bold flex items-center gap-2 mb-3">
        <Layers className="w-5 h-5 shrink-0" />
        <span>Tech Stack</span>
      </h2>

      <div className="flex flex-col gap-3">
        {categories.map((category) => (
          <div key={category.label}>
            <h3 className="text-xs font-bold mb-1.5">{category.label}</h3>
            <div className="flex flex-wrap gap-1.5 text-neutral-600 dark:text-neutral-300">
              {category.items.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 text-xs sm:text-sm rounded-md border border-neutral-200 dark:border-[#414144]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
