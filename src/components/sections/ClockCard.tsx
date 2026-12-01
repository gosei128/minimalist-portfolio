import { Card } from "../common/Card";
import { useClock } from "../../hooks/useClock";

/**
 * Live local clock and date card.
 */
export function ClockCard() {
  const { time, date } = useClock();

  return (
    <Card className="hidden sm:flex flex-col items-center justify-center text-center">
      <h3 className="text-2xl font-bold tracking-tight mb-0.5">{time}</h3>
      <small className="text-xs font-semibold text-neutral-500 dark:text-neutral-400">
        {date}
      </small>
    </Card>
  );
}
