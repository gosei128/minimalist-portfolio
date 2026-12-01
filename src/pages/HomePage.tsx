import type { PortfolioData } from "../types/portfolio";
import { Header } from "../components/layout/Header";
import { Footer } from "../components/layout/Footer";
import { AboutSection } from "../components/sections/AboutSection";
import { ProjectsSection } from "../components/sections/ProjectsSection";
import { GitHubContributionsSection } from "../components/sections/GitHubContributionsSection";
import { ClockCard } from "../components/sections/ClockCard";
import { EducationSection } from "../components/sections/EducationSection";
import { TechStackSection } from "../components/sections/TechStackSection";

interface HomePageProps {
  data: PortfolioData;
  isDark: boolean;
  onToggleTheme: () => void;
}

/**
 * Main landing page displaying profile, bio, project carousel, clock, education, and tech stack.
 */
export function HomePage({ data, isDark, onToggleTheme }: HomePageProps) {
  return (
    <main className="max-w-5xl mx-auto px-3 sm:px-6 py-4 flex flex-col items-center">
      <Header
        profile={data.profile}
        isDark={isDark}
        onToggleTheme={onToggleTheme}
      />

      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-4 mt-4 animate-fade-in-up">
        <section className="lg:col-span-8 flex flex-col gap-4">
          <AboutSection about={data.about} isDark={isDark} />
          <ProjectsSection projects={data.projects} isDark={isDark} />
          <GitHubContributionsSection
            username={data.profile.githubUsername}
            isDark={isDark}
          />
        </section>

        <aside className="lg:col-span-4 flex flex-col gap-4">
          <ClockCard />
          <EducationSection education={data.education} isDark={isDark} />
          <TechStackSection categories={data.techStack} isDark={isDark} />
        </aside>
      </div>

      <Footer
        footer={data.footer}
        email={data.profile.email}
        isDark={isDark}
      />
    </main>
  );
}
