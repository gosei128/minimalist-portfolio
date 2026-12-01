import { ArrowUpRight, Mail } from "lucide-react";

interface FloatingCtaProps {
  email: string;
}

/**
 * Fixed bottom-center call-to-action pill with shimmer and availability pulse animations.
 */
export function FloatingCta({ email }: FloatingCtaProps) {
  return (
    <div className="fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 px-3 w-full max-w-fit pointer-events-none">
      <a
        href={`mailto:${email}`}
        className="pointer-events-auto group relative inline-flex items-center gap-2.5 px-4 sm:px-5 py-2.5 sm:py-3 rounded-full bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 text-xs sm:text-sm font-semibold shadow-[0_10px_30px_rgba(0,0,0,0.22)] dark:shadow-[0_10px_30px_rgba(255,255,255,0.14)] border border-neutral-700/70 dark:border-neutral-300 overflow-hidden transition-all duration-300 hover:scale-105 active:scale-95"
      >
        {/* Periodic shimmer sweep */}
        <span
          aria-hidden="true"
          className="animate-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 dark:via-black/15 to-transparent"
        />

        {/* Pulsing availability dot */}
        <span className="relative flex h-2.5 w-2.5 shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
        </span>

        <Mail className="w-4 h-4 shrink-0" />
        <span className="whitespace-nowrap">Let&apos;s Connect</span>
        <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </a>
    </div>
  );
}
