// Dates and times for appointments. The server runs in UTC, the appointments
// are in Swiss time, so nothing here may depend on the server's own time zone.
export const TIME_ZONE = "Europe/Zurich";

const DAY = /^\d{4}-\d{2}-\d{2}$/;

/** "2026-12-16", from the day chosen in the calendar */
export function isDay(value: string): boolean {
  return DAY.test(value) && !Number.isNaN(Date.parse(`${value}T00:00:00Z`));
}

/** The day as chosen in the browser, without any time zone conversion */
export function toDay(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function offsetMs(instant: Date): number {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone: TIME_ZONE,
      hourCycle: "h23",
      year: "numeric",
      month: "numeric",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
      second: "numeric",
    })
      .formatToParts(instant)
      .map(({ type, value }) => [type, Number(value)]),
  );
  const asUtc = Date.UTC(
    parts.year,
    parts.month - 1,
    parts.day,
    parts.hour,
    parts.minute,
    parts.second,
  );
  return asUtc - Math.floor(instant.getTime() / 1000) * 1000;
}

/** 1 to 12 */
export function currentMonth(): number {
  return Number(
    new Intl.DateTimeFormat("en-US", {
      timeZone: TIME_ZONE,
      month: "numeric",
    }).format(new Date()),
  );
}

/** The moment when clocks in Zurich show this day and time */
export function zurichTime(day: string, minutesAfterMidnight: number): Date {
  const wallClock =
    Date.parse(`${day}T00:00:00Z`) + minutesAfterMidnight * 60000;
  const guess = new Date(wallClock - offsetMs(new Date(wallClock)));
  return new Date(wallClock - offsetMs(guess));
}

export function formatZurichTime(instant: Date): string {
  return instant.toLocaleTimeString("de-CH", {
    timeZone: TIME_ZONE,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

export function formatZurichDate(instant: Date): string {
  return instant.toLocaleDateString("de-CH", {
    timeZone: TIME_ZONE,
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
