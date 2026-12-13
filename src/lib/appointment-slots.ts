import { zurichTime } from "@/lib/zurich-time";

// First calls take place from 8:00 to 20:00 Swiss time
const DAY_START = 8 * 60;
const DAY_END = 20 * 60;
// A first call with parents and child takes about 90 minutes and can start
// every half hour
const DURATION = 90;
const STEP = 30;

export type Slot = { start: Date; end: Date };

/** All possible appointments on a day, e.g. "2026-12-16" */
export function slotsOfDay(day: string): Slot[] {
  const slots: Slot[] = [];
  for (let from = DAY_START; from + DURATION <= DAY_END; from += STEP) {
    slots.push({
      start: zurichTime(day, from),
      end: zurichTime(day, from + DURATION),
    });
  }
  return slots;
}
