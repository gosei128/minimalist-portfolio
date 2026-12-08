import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "../../types/portfolio";

interface ProjectCardProps {
  project: ProjectItem;
  layout?: "vertical" | "horizontal";
  className?: string;
}

interface ToolBadgesProps {
  tools?: string[];
  maxVisible?: number;
}

function ToolBadges({ tools, maxVisible }: ToolBadgesProps) {
  if (!tools || tools.length === 0) return null;

  const visibleTools =
    maxVisible && tools.length > maxVisible
      ? tools.slice(0, maxVisible)
      : tools;
  const remainingCount = tools.length - visibleTools.length;

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {visibleTools.map((tool) => (
        <span
          key={tool}
          className="px-2 py-0.5 rounded-md border border-neutral-200 dark:border-[#414144] bg-neutral-50 dark:bg-[#1a1a1e] text-[10px] sm:text-xs font-medium text-neutral-600 dark:text-neutral-300"
        >
          {tool}
        </span>
      ))}
      {remainingCount > 0 && (
        <span className="px-2 py-0.5 rounded-md border border-neutral-200 dark:border-[#414144] text-[10px] sm:text-xs font-medium text-neutral-500 dark:text-neutral-400">
          +{remainingCount}
        </span>
      )}
    </div>
  );
}

/**
 * Reusable project card supporting app-showcase style (`type: "app"`) and
 * screenshot-banner style (`type: "web"`) across vertical and horizontal layouts.
 */
export function ProjectCard({
  project,
  layout = "vertical",
  className = "",
}: ProjectCardProps) {
  const isExternal = project.link.startsWith("http");
  const isPlaceholder = project.link === "#";
  const isHorizontal = layout === "horizontal";
  const maxToolsInCard = isHorizontal ? undefined : 4;
  const hoverShadowClass = isHorizontal
    ? "hover:-translate-y-0.5 hover:shadow-[0_15px_25px_1px_rgb(242,241,241)] dark:hover:shadow-[0_15px_25px_1px_rgb(28,28,28)]"
    : "";

  if (project.type === "app") {
    return (
      <article
        className={`rounded-2xl border border-neutral-200 dark:border-[#414144] bg-white dark:bg-[#131316] p-4 sm:p-5 flex flex-col justify-between gap-3 transition-all duration-300 ${hoverShadowClass} ${className}`}
      >
        <div className="flex flex-col gap-3">
          {project.tags && project.tags.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5">
              {project.tags.map((tag, index) => (
                <span
                  key={tag}
                  className={`px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase ${
                    index === 0
                      ? "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900"
                      : "border border-neutral-200 dark:border-[#414144] text-neutral-500 dark:text-neutral-400"
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          <div className="flex items-center gap-3.5">
            <div className="w-14 h-14 rounded-2xl border border-neutral-200 dark:border-[#414144] bg-neutral-100 dark:bg-[#1f1f23] flex items-center justify-center overflow-hidden shrink-0">
              {project.image ? (
                <img
                  src={project.image}
                  alt={project.title}
                  draggable={false}
                  className="w-full h-full object-cover select-none"
                />
              ) : (
                <span className="text-lg font-bold text-neutral-700 dark:text-neutral-200 select-none">
                  {project.title.charAt(0).toUpperCase()}
                </span>
              )}
            </div>

            <h3 className="text-base sm:text-lg font-semibold leading-snug">
              {project.title}
            </h3>
          </div>

          <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed line-clamp-2">
            {project.description}
          </p>

          <ToolBadges tools={project.tools} maxVisible={maxToolsInCard} />
        </div>

        <div className="pt-1">
          {isPlaceholder ? (
            <span className="inline-flex items-center justify-center px-4 py-2 rounded-lg border border-neutral-200 dark:border-[#414144] text-xs font-medium text-neutral-400 dark:text-neutral-500 cursor-default">
              Coming Soon
            </span>
          ) : (
            <a
              href={project.link}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noopener noreferrer" : undefined}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-neutral-200 dark:border-[#414144] text-xs sm:text-sm font-medium text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-[#1f1f23] transition-colors"
            >
              <span>View Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          )}
        </div>
      </article>
    );
  }

  if (isHorizontal) {
    return (
      <article
        className={`rounded-2xl border border-neutral-200 dark:border-[#414144] bg-white dark:bg-[#131316] p-4 sm:p-5 flex flex-col sm:flex-row gap-4 sm:gap-5 transition-all duration-300 ${hoverShadowClass} ${className}`}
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
          <div className="space-y-2">
            <h3 className="text-lg sm:text-xl font-semibold">
              {project.title}
            </h3>
            <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
              {project.description}
            </p>
            <ToolBadges tools={project.tools} />
          </div>

          <div className="pt-1">
            {isPlaceholder ? (
              <span className="inline-flex items-center justify-center px-4 py-2 rounded-lg border border-neutral-200 dark:border-[#414144] text-xs font-medium text-neutral-400 dark:text-neutral-500 cursor-default">
                Coming Soon
              </span>
            ) : (
              <a
                href={project.link}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-neutral-200 dark:border-[#414144] text-xs sm:text-sm font-medium text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-[#1f1f23] transition-colors"
              >
                <span>View Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      className={`rounded-2xl border border-neutral-200 dark:border-[#414144] bg-white dark:bg-[#131316] overflow-hidden flex flex-col transition-all duration-300 ${className}`}
    >
      <div className="h-[140px] sm:h-[150px] w-full bg-neutral-100 dark:bg-[#1f1f23] flex items-center justify-center overflow-hidden shrink-0">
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

      <div className="p-4 flex flex-col justify-between flex-1 gap-2.5">
        <div className="space-y-1.5">
          <h3 className="text-base font-semibold">{project.title}</h3>
          <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 leading-snug line-clamp-2">
            {project.description}
          </p>
          <ToolBadges tools={project.tools} maxVisible={maxToolsInCard} />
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
