import { GitHubCalendar } from "react-github-calendar";
import { Card } from "../common/Card";

interface GitHubContributionsSectionProps {
  username: string;
  isDark: boolean;
}

/**
 * Displays the user's GitHub contribution graph with light/dark theme support.
 */
export function GitHubContributionsSection({
  username,
  isDark,
}: GitHubContributionsSectionProps) {
  return (
    <Card>
      <div className="flex items-center justify-between gap-2 mb-3">
        <h2 className="text-lg font-bold flex items-center gap-2">
          <img
            src={
              isDark
                ? "/assets/images/github.png"
                : "/assets/images/github-dark.png"
            }
            alt=""
            className="w-5 h-5"
          />
          <span>GitHub Contributions</span>
        </h2>

        <a
          href={`https://github.com/${username}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
        >
          @{username} ↗
        </a>
      </div>

      <div className="w-full overflow-x-auto pb-1">
        <div className="min-w-[540px] flex justify-center">
          <GitHubCalendar
            username={username}
            colorScheme={isDark ? "dark" : "light"}
            blockSize={11}
            blockMargin={3}
            fontSize={12}
          />
        </div>
      </div>
    </Card>
  );
}
