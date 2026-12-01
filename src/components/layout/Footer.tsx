import type { FooterData } from "../../types/portfolio";

interface FooterProps {
  footer: FooterData;
  email: string;
  isDark: boolean;
}

/**
 * Page footer with call-to-action, social links, email link, and copyright.
 */
export function Footer({ footer, email, isDark }: FooterProps) {
  return (
    <footer className="w-full border-t border-neutral-200 dark:border-[#414144] rounded-lg p-6 mt-4">
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-center">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold">
            {footer.headingPrefix}{" "}
            <span className="text-neutral-500 dark:text-neutral-400">
              {footer.headingHighlight}
            </span>
          </h2>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1 mb-4">
            {footer.subtitle}
          </p>

          <div className="flex items-center gap-2">
            {footer.socials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="w-10 h-10 rounded-lg border border-neutral-200 dark:border-[#414144] bg-white dark:bg-[#1f1f23] flex items-center justify-center transition-transform duration-200 hover:-translate-y-0.5"
              >
                <img
                  src={isDark ? social.darkIcon : social.lightIcon}
                  alt={social.name}
                  className="w-5 h-5"
                />
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-start xl:items-end text-left xl:text-right">
          <h3 className="text-xs font-bold tracking-wider text-neutral-500 dark:text-neutral-400 mb-2">
            {footer.getInTouchLabel}
          </h3>

          <a
            href={`mailto:${email}`}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-neutral-200 dark:border-[#414144] bg-white dark:bg-[#1f1f23] text-sm text-neutral-600 dark:text-neutral-300 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-sm"
          >
            <img
              src="/assets/images/email-filled.svg"
              alt=""
              className="w-5 h-5 dark:invert"
            />
            <span>{email}</span>
          </a>

          <p className="mt-5 text-xs space-y-1">
            <span className="block">{footer.copyright}</span>
            <span className="block text-neutral-500 dark:text-neutral-400">
              {footer.builtWith}
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
