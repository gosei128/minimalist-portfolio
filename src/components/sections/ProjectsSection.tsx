import { Card } from "../common/Card";
import type { ProjectItem } from "../../types/portfolio";

interface ProjectsSectionProps {
  projects: ProjectItem[];
  isDark: boolean;
}

/**
 * Renders the responsive grid of portfolio projects.
 */
export function ProjectsSection({ projects, isDark }: ProjectsSectionProps) {
  return (
    <Card>
      <h2 className="text-lg font-bold flex items-center gap-2 mb-3">
        <img
          src={
            isDark
              ? "/assets/images/panels-top-left-light.png"
              : "/assets/images/panels-top-left-dark.png"
          }
          alt=""
          className="w-5 h-5"
        />
        <span>Projects</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full">
        {projects.map((project) => {
          const isExternal = project.link.startsWith("http");

          return (
            <div
              key={project.id}
              className="rounded-xl border border-neutral-200 dark:border-[#414144] bg-white dark:bg-[#131316] overflow-hidden flex flex-col h-[260px] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_15px_25px_1px_rgb(242,241,241)] dark:hover:shadow-[0_15px_25px_1px_rgb(28,28,28)]"
            >
              <div className="h-[130px] w-full bg-neutral-100 dark:bg-[#1f1f23] flex items-center justify-center overflow-hidden shrink-0">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <span className="text-xs text-neutral-400 dark:text-neutral-500">
                    Coming Soon
                  </span>
                )}
              </div>

              <div className="p-3 flex flex-col justify-between flex-1">
                <div>
                  <h3 className="text-sm font-semibold">{project.title}</h3>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-snug mt-0.5 line-clamp-2">
                    {project.description}
                  </p>
                </div>

                <a
                  href={project.link}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  className="mt-auto inline-flex items-center justify-center w-full py-1.5 rounded-md border border-neutral-200 dark:border-[#414144] text-xs font-medium text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-[#1f1f23] transition-colors"
                >
                  View Project
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
