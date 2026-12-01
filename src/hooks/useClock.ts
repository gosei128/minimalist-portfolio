import { useEffect, useState } from "react";

interface ClockState {
  time: string;
  date: string;
}

function formatClock(now: Date): ClockState {
  return {
    time: now.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    }),
    date: now.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    }),
  };
}

/**
 * Returns formatted current time and date, updated every second.
 */
export function useClock(): ClockState {
  const [clock, setClock] = useState<ClockState>(() => formatClock(new Date()));

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setClock(formatClock(new Date()));
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, []);

  return clock;
}
