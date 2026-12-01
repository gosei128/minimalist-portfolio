import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "../../types/portfolio";

interface ProjectCardProps {
  project: ProjectItem;
  layout?: "vertical" | "horizontal";
  className?: string;
  imageHeightClass?: string;
}

/**
 * Reusable project card supporting vertical (carousel) and horizontal (list page) layouts.
 */
export function ProjectCard({
  project,
  layout = "vertical",
  className = "",
  imageHeightClass = "h-[160px] sm:h-[190px]",
}: ProjectCardProps) {
  const isExternal = project.link.startsWith("http");

  if (layout === "horizontal") {
    return (
      <article
        className={`rounded-xl border border-neutral-200 dark:border-[#414144] bg-white dark:bg-[#131316] p-4 sm:p-5 flex flex-col sm:flex-row gap-4 sm:gap-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_15px_25px_1px_rgb(242,241,241)] dark:hover:shadow-[0_15px_25px_1px_rgb(28,28,28)] ${className}`}
      >
        <div className="w-full sm:w-56 md:w-64 h-44 sm:h-40 rounded-lg bg-neutral-100 dark:bg-[#1f1f23] flex items-center justify-center overflow-hidden shrink-0">
          {project.image ? (
            <img
              src={project.image}
              alt={project.title}
              draggable={false}
              className="w-full h-full object-contain select-none"
            />
          ) : (
            <span className="text-xs font-medium text-neutral-400 dark:text-neutral-500">
              Coming Soon
            </span>
          )}
        </div>

        <div className="flex flex-col justify-between flex-1 gap-3">
          <div>
            <h3 className="text-lg sm:text-xl font-semibold">{project.title}</h3>
            <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed mt-1.5">
              {project.description}
            </p>
          </div>

          <div className="pt-1">
            <a
              href={project.link}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noopener noreferrer" : undefined}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-neutral-200 dark:border-[#414144] text-xs sm:text-sm font-medium text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-[#1f1f23] transition-colors"
            >
              <span>View Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      className={`rounded-xl border border-neutral-200 dark:border-[#414144] bg-white dark:bg-[#131316] overflow-hidden flex flex-col transition-all duration-300 ${className}`}
    >
      <div
        className={`${imageHeightClass} w-full bg-neutral-100 dark:bg-[#1f1f23] flex items-center justify-center overflow-hidden shrink-0`}
      >
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            draggable={false}
            className="w-full h-full object-contain select-none"
          />
        ) : (
          <span className="text-xs font-medium text-neutral-400 dark:text-neutral-500">
            Coming Soon
          </span>
        )}
      </div>

      <div className="p-4 flex flex-col justify-between flex-1 gap-3">
        <div>
          <h3 className="text-base font-semibold">{project.title}</h3>
          <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 leading-snug mt-1">
            {project.description}
          </p>
        </div>

        <a
          href={project.link}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          className="mt-auto inline-flex items-center justify-center w-full py-2 rounded-lg border border-neutral-200 dark:border-[#414144] text-xs sm:text-sm font-medium text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-[#1f1f23] transition-colors"
        >
          View Project
        </a>
      </div>
    </article>
  );
}
