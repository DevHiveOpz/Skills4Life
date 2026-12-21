import { expect, test } from "@playwright/test";
import { slotsOfDay } from "../../src/lib/appointment-slots";
import {
  formatZurichDate,
  formatZurichTime,
  isDay,
  toDay,
} from "../../src/lib/zurich-time";

// The chosen day and time must be the ones in the calendar and in the e-mail
for (const [day, firstStart, label] of [
  ["2026-12-16", "2026-12-16T07:00:00.000Z", "Mittwoch, 16. Dezember 2026"],
  ["2027-07-07", "2027-07-07T06:00:00.000Z", "Mittwoch, 7. Juli 2027"],
  ["2027-03-29", "2027-03-29T06:00:00.000Z", "Montag, 29. März 2027"],
]) {
  test(`appointments on ${day} are in Swiss time`, () => {
    const slots = slotsOfDay(day);
    expect(slots[0].start.toISOString()).toBe(firstStart);
    expect(formatZurichTime(slots[0].start)).toBe("08:00");
    expect(formatZurichDate(slots[0].start)).toBe(label);
    expect(formatZurichTime(slots.at(-1)!.end)).toBe("20:00");
    // A first call takes about 90 minutes
    expect(slots[0].end.getTime() - slots[0].start.getTime()).toBe(5_400_000);
  });
}

test("only real days are accepted", () => {
  expect(isDay("2026-12-16")).toBe(true);
  expect(isDay("2026-12-15T23:00:00.000Z")).toBe(false);
  expect(isDay("2026-13-40")).toBe(false);
  expect(toDay(new Date(2026, 11, 16))).toBe("2026-12-16");
});

test.describe("in a browser in Zurich", () => {
  test.use({ timezoneId: "Europe/Zurich" });

  test("calendar asks for exactly the chosen day", async ({ page }) => {
    let asked = "";
    await page.route("**/api/calendar/available-slots**", (route) => {
      asked = new URL(route.request().url()).searchParams.get("date") ?? "";
      return route.fulfill({ json: { slots: [] } });
    });
    await page.goto("/familien/eltern-check#booking");
    const section = page.locator("#booking");
    await section.getByRole("button", { name: "Nächster Monat" }).click();
    const title = await section
      .getByText(/\b20\d\d\b/)
      .first()
      .innerText();
    // The first three days of a month always contain a day that is not a Sunday
    const button = section
      .locator("button:enabled")
      .filter({ hasText: /^(2|3)$/ })
      .first();
    const chosen = (await button.innerText()).padStart(2, "0");
    await button.click();
    await expect.poll(() => asked).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(asked.slice(0, 4)).toBe(title.match(/\d{4}/)![0]);
    expect(asked.slice(8)).toBe(chosen);
  });
});
