import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Card } from "../common/Card";
import { ProjectCard } from "../common/ProjectCard";
import type { ProjectItem } from "../../types/portfolio";

interface ProjectsSectionProps {
  projects: ProjectItem[];
  isDark: boolean;
}

const SWIPE_THRESHOLD_PX = 45;

type CardPosition = "center" | "left" | "right" | "hidden";

function getCardPosition(index: number, activeIndex: number, total: number): CardPosition {
  if (total <= 1) return "center";
  if (index === activeIndex) return "center";

  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;

  if (index === prevIndex) return "left";
  if (index === nextIndex) return "right";
  return "hidden";
}

const POSITION_CLASSES: Record<CardPosition, string> = {
  center:
    "z-30 translate-x-0 translate-y-0 rotate-0 scale-100 opacity-100 shadow-xl",
  left:
    "z-10 -translate-x-[38%] sm:-translate-x-[46%] translate-y-3 -rotate-[7deg] scale-[0.88] opacity-65 hover:opacity-85 cursor-pointer",
  right:
    "z-20 translate-x-[38%] sm:translate-x-[46%] translate-y-3 rotate-[7deg] scale-[0.88] opacity-65 hover:opacity-85 cursor-pointer",
  hidden:
    "z-0 translate-x-0 translate-y-4 rotate-0 scale-75 opacity-0 pointer-events-none",
};

/**
 * Interactive fanned card-deck project carousel with swipe/drag, click-to-focus, and View All link.
 */
export function ProjectsSection({ projects, isDark }: ProjectsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startXRef = useRef<number | null>(null);

  const total = projects.length;

  const goTo = (index: number) => {
    if (total === 0) return;
    setActiveIndex((index + total) % total);
  };

  const handlePrev = () => goTo(activeIndex - 1);
  const handleNext = () => goTo(activeIndex + 1);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("a, button")) return;
    startXRef.current = e.clientX;
    setIsDragging(true);
    setDragOffset(0);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || startXRef.current === null) return;
    setDragOffset(e.clientX - startXRef.current);
  };

  const finishDrag = () => {
    if (!isDragging) return;
    if (dragOffset < -SWIPE_THRESHOLD_PX) {
      handleNext();
    } else if (dragOffset > SWIPE_THRESHOLD_PX) {
      handlePrev();
    }
    startXRef.current = null;
    setIsDragging(false);
    setDragOffset(0);
  };

  return (
    <Card className="hover:translate-y-0 overflow-hidden">
      <div className="flex items-center justify-between gap-2 mb-4">
        <h2 className="text-lg font-bold flex items-center gap-2">
          <img
            src={
              isDark
                ? "/assets/images/panels-top-left-light.png"
                : "/assets/images/panels-top-left-dark.png"
            }
            alt=""
            className="w-5 h-5"
          />
          <span>Projects</span>
        </h2>

        <Link
          to="/projects"
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-neutral-200 dark:border-[#414144] text-xs font-semibold tracking-wide text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-[#1f1f23] transition-colors"
        >
          <span>ALL PROJECTS</span>
          <span aria-hidden="true">→</span>
        </Link>
      </div>

      {/* Fanned Card Deck Stage */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured projects"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") handlePrev();
          if (e.key === "ArrowRight") handleNext();
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onPointerLeave={finishDrag}
        className="relative w-full h-[325px] sm:h-[345px] flex items-center justify-center overflow-hidden touch-pan-y select-none cursor-grab active:cursor-grabbing focus:outline-none"
      >
        {projects.map((project, index) => {
          const position = getCardPosition(index, activeIndex, total);
          const isCenter = position === "center";

          return (
            <div
              key={project.id}
              onClick={() => {
                if (!isCenter && Math.abs(dragOffset) < 8) {
                  goTo(index);
                }
              }}
              style={
                isCenter && isDragging
                  ? {
                      transform: `translateX(${dragOffset}px) rotate(${dragOffset * 0.03}deg)`,
                    }
                  : undefined
              }
              className={`absolute w-[76%] max-w-[300px] sm:w-[340px] sm:max-w-none ${
                isDragging && isCenter
                  ? "transition-none"
                  : "transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              } ${POSITION_CLASSES[position]}`}
            >
              <div className={!isCenter ? "pointer-events-none" : ""}>
                <ProjectCard
                  project={project}
                  className="h-[285px] sm:h-[305px]"
                  imageHeightClass="h-[145px] sm:h-[165px]"
                />
              </div>
            </div>
          );
        })}
      </div>

      {total > 1 && (
        <div className="flex items-center justify-center gap-2 mt-2 pt-1">
          {projects.map((project, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => goTo(index)}
                aria-label={`Go to ${project.title}`}
                aria-current={isActive ? "true" : undefined}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "w-6 bg-neutral-900 dark:bg-neutral-100"
                    : "w-2 bg-neutral-300 dark:bg-neutral-600 hover:bg-neutral-400"
                }`}
              />
            );
          })}
        </div>
      )}
    </Card>
  );
}
