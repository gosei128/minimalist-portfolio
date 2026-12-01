import type { PortfolioData } from "../types/portfolio";
import { Header } from "../components/layout/Header";
import { Footer } from "../components/layout/Footer";
import { AboutSection } from "../components/sections/AboutSection";
import { ProjectsSection } from "../components/sections/ProjectsSection";
import { GitHubContributionsSection } from "../components/sections/GitHubContributionsSection";
import { ClockCard } from "../components/sections/ClockCard";
import { EducationSection } from "../components/sections/EducationSection";
import { TechStackSection } from "../components/sections/TechStackSection";
import { WhatIDoSection } from "../components/sections/WhatIDoSection";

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
          <AboutSection about={data.about} />
          <ProjectsSection projects={data.projects} />
        </section>

        <aside className="lg:col-span-4 flex flex-col gap-4">
          <ClockCard />
          <EducationSection education={data.education} />
          <TechStackSection categories={data.techStack} />
          <WhatIDoSection whatIDo={data.whatIDo} />
        </aside>
      </div>

      <div className="w-full mt-4 animate-fade-in-up">
        <GitHubContributionsSection
          username={data.profile.githubUsername}
          isDark={isDark}
        />
      </div>

      <Footer footer={data.footer} email={data.profile.email} />
    </main>
  );
}
