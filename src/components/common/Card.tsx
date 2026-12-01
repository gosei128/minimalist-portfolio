import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}

/**
 * Reusable surface container with consistent border, dark mode, and hover lift styling.
 */
export function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`rounded-xl border border-neutral-200 dark:border-[#414144] bg-white dark:bg-[#131316] p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_15px_25px_1px_rgb(242,241,241)] dark:hover:shadow-[0_15px_25px_1px_rgb(28,28,28)] ${className}`}
    >
      {children}
    </div>
  );
}
