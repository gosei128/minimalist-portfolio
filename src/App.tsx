import { BrowserRouter, Route, Routes } from "react-router-dom";
import portfolioJson from "./data/portfolio.json";
import type { PortfolioData } from "./types/portfolio";
import { useTheme } from "./hooks/useTheme";
import { HomePage } from "./pages/HomePage";
import { ProjectsPage } from "./pages/ProjectsPage";
import { FloatingCta } from "./components/common/FloatingCta";

const portfolioData = portfolioJson as PortfolioData;

/**
 * Root application component with routing and theme management.
 */
export function App() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen pb-20 bg-white dark:bg-[#131316] text-neutral-900 dark:text-[#cccccc] transition-colors duration-300">
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                data={portfolioData}
                isDark={isDark}
                onToggleTheme={toggleTheme}
              />
            }
          />
          <Route
            path="/projects"
            element={
              <ProjectsPage
                data={portfolioData}
                isDark={isDark}
                onToggleTheme={toggleTheme}
              />
            }
          />
          <Route
            path="*"
            element={
              <HomePage
                data={portfolioData}
                isDark={isDark}
                onToggleTheme={toggleTheme}
              />
            }
          />
        </Routes>
        <FloatingCta email={portfolioData.profile.email} />
      </BrowserRouter>
    </div>
  );
}

export default App;
