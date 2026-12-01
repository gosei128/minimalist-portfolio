import { useEffect } from "react";
import { Link } from "react-router-dom";
import type { PortfolioData } from "../types/portfolio";
import { ProjectCard } from "../components/common/ProjectCard";
import { Footer } from "../components/layout/Footer";

interface ProjectsPageProps {
  data: PortfolioData;
  isDark: boolean;
  onToggleTheme: () => void;
}

/**
 * Dedicated page showcasing all portfolio projects in a responsive grid.
 */
export function ProjectsPage({ data, isDark, onToggleTheme }: ProjectsPageProps) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="max-w-5xl mx-auto px-3 sm:px-6 py-6 flex flex-col min-h-screen">
      <div className="w-full flex items-center justify-between gap-4 pb-4 border-b border-neutral-200 dark:border-[#414144]">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-neutral-200 dark:border-[#414144] bg-white dark:bg-[#1f1f23] text-xs sm:text-sm font-semibold text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-[#2a2a30] transition-colors"
        >
          <span aria-hidden="true">←</span>
          <span>Back to Home</span>
        </Link>

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          className="w-10 h-10 rounded-lg border border-neutral-300 dark:border-[#414144] bg-[#f1f2f3] dark:bg-[#1f1f23] flex items-center justify-center cursor-pointer transition-colors"
        >
          <img
            src={isDark ? "/assets/images/sun.png" : "/assets/images/moon.png"}
            alt=""
            className="w-5 h-5"
          />
        </button>
      </div>

      <section className="py-6 flex-1 animate-fade-in-up">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold flex items-center gap-2.5">
              <img
                src={
                  isDark
                    ? "/assets/images/panels-top-left-light.png"
                    : "/assets/images/panels-top-left-dark.png"
                }
                alt=""
                className="w-6 h-6"
              />
              <span>All Projects</span>
            </h1>
            <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
              A complete collection of my work and experiments.
            </p>
          </div>

          <span className="px-3 py-1 rounded-full border border-neutral-200 dark:border-[#414144] text-xs font-semibold text-neutral-600 dark:text-neutral-300">
            {data.projects.length} Projects
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {data.projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              className="h-[280px] hover:-translate-y-1 hover:shadow-[0_15px_25px_1px_rgb(242,241,241)] dark:hover:shadow-[0_15px_25px_1px_rgb(28,28,28)]"
              imageHeightClass="h-[145px]"
            />
          ))}
        </div>
      </section>

      <Footer
        footer={data.footer}
        email={data.profile.email}
        isDark={isDark}
      />
    </main>
  );
}
