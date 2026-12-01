import portfolioJson from "./data/portfolio.json";
import type { PortfolioData } from "./types/portfolio";
import { useTheme } from "./hooks/useTheme";
import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { AboutSection } from "./components/sections/AboutSection";
import { ProjectsSection } from "./components/sections/ProjectsSection";
import { ClockCard } from "./components/sections/ClockCard";
import { EducationSection } from "./components/sections/EducationSection";
import { TechStackSection } from "./components/sections/TechStackSection";

const portfolioData = portfolioJson as PortfolioData;

/**
 * Root application component composing the responsive portfolio layout.
 */
export function App() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-white dark:bg-[#131316] text-neutral-900 dark:text-[#cccccc] transition-colors duration-300">
      <main className="max-w-5xl mx-auto px-3 sm:px-6 py-4 flex flex-col items-center">
        <Header
          profile={portfolioData.profile}
          isDark={isDark}
          onToggleTheme={toggleTheme}
        />

        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-4 mt-4 animate-fade-in-up">
          <section className="lg:col-span-8 flex flex-col gap-4">
            <AboutSection about={portfolioData.about} isDark={isDark} />
            <ProjectsSection projects={portfolioData.projects} isDark={isDark} />
          </section>

          <aside className="lg:col-span-4 flex flex-col gap-4">
            <ClockCard />
            <EducationSection education={portfolioData.education} isDark={isDark} />
            <TechStackSection categories={portfolioData.techStack} isDark={isDark} />
          </aside>
        </div>

        <Footer
          footer={portfolioData.footer}
          email={portfolioData.profile.email}
          isDark={isDark}
        />
      </main>
    </div>
  );
}

export default App;
