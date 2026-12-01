import { useEffect, useRef, useState } from "react";
import type { ProfileData } from "../../types/portfolio";

interface HeaderProps {
  profile: ProfileData;
  isDark: boolean;
  onToggleTheme: () => void;
}

/**
 * Top profile header with animated avatar, bio details, primary actions, and theme toggle.
 */
export function Header({ profile, isDark, onToggleTheme }: HeaderProps) {
  const [videoEnded, setVideoEnded] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    setVideoEnded(false);
  }, [isDark]);

  const videoSrc = isDark ? profile.media.darkVideo : profile.media.lightVideo;
  const imageSrc = isDark ? profile.media.darkImage : profile.media.lightImage;

  return (
    <header className="relative w-full flex flex-col md:flex-row items-center gap-4 p-3 sm:p-4">
      <div className="relative w-[136px] h-[136px] sm:w-[150px] sm:h-[150px] rounded-xl p-0.5 shrink-0 flex items-center justify-center overflow-hidden">
        {!videoEnded ? (
          <video
            key={videoSrc}
            ref={videoRef}
            src={videoSrc}
            autoPlay
            muted
            playsInline
            onEnded={() => setVideoEnded(true)}
            className="w-full h-full object-cover rounded-[9px]"
          />
        ) : (
          <img
            src={imageSrc}
            alt={profile.name}
            className="w-full h-full object-cover rounded-[9px]"
          />
        )}
      </div>

      <div className="w-full flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="w-full flex flex-col items-center md:items-start text-center md:text-left">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight flex items-center gap-2 mb-1">
            {profile.name}
            <img
              src={profile.verifiedIcon}
              alt="Verified"
              className="w-7 h-7 object-contain"
            />
          </h1>

          <ul className="list-none p-0 m-0 text-sm sm:text-base space-y-0.5">
            <li className="text-neutral-500 dark:text-neutral-400">
              <small className="text-sm">📍 {profile.location}</small>
            </li>
            <li>
              <strong className="font-semibold">💻 {profile.role}</strong>
            </li>
          </ul>

          <div className="w-full flex flex-wrap justify-center md:justify-start gap-2 mt-3">
            <a
              href={`mailto:${profile.email}`}
              className="flex-1 md:flex-initial inline-flex items-center justify-center gap-2 px-3 py-1.5 rounded-lg bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 text-xs sm:text-sm font-semibold transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_5px_20px_1px_rgb(209,208,208)] dark:hover:shadow-[0_5px_20px_1px_rgba(255,255,255,0.15)]"
            >
              <img src="/assets/images/mail.png" alt="" className="w-4 h-4 dark:invert" />
              <span>Send Email</span>
            </a>

            <a
              href={profile.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 md:flex-initial inline-flex items-center justify-center gap-2 px-3 py-1.5 rounded-lg border border-neutral-400 dark:border-[#555] bg-white dark:bg-transparent text-neutral-900 dark:text-neutral-200 hover:dark:bg-white hover:dark:text-black text-xs sm:text-sm font-semibold transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_5px_20px_1px_rgb(209,208,208)] dark:hover:shadow-[0_5px_20px_1px_rgba(255,255,255,0.15)]"
            >
              <img src="/assets/images/file-text.png" alt="" className="w-4 h-4 dark:invert" />
              <span>Download my CV</span>
            </a>
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          className="absolute top-3 right-3 md:static shrink-0 w-10 h-10 rounded-lg border border-neutral-300 dark:border-[#414144] bg-[#f1f2f3] dark:bg-[#1f1f23] flex items-center justify-center cursor-pointer transition-colors"
        >
          <img
            src={isDark ? "/assets/images/sun.png" : "/assets/images/moon.png"}
            alt=""
            className="w-5 h-5"
          />
        </button>
      </div>
    </header>
  );
}
