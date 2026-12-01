import type { ProjectItem } from "../../types/portfolio";

interface ProjectCardProps {
  project: ProjectItem;
  className?: string;
  imageHeightClass?: string;
}

/**
 * Reusable project card used in both the home carousel and the all-projects page.
 */
export function ProjectCard({
  project,
  className = "",
  imageHeightClass = "h-[160px] sm:h-[190px]",
}: ProjectCardProps) {
  const isExternal = project.link.startsWith("http");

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
