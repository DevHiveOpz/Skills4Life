import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test, type Page } from "@playwright/test";

// Rule from KONZEPT-MOBIL.md: the mobile redesign changes only how content is
// shown, never the content. Every text of /familien must still be on one of
// its pages
// (also when it sits behind "Mehr erfahren" or on a card further along a row).
// Update the list only when Diego changes a text on purpose:
//   UPDATE_TEXT=1 npx playwright test familien-text --project=desktop-1440
const baselineFile = join(__dirname, "familien-text.txt");

// Texts that change on their own: the typed word in the title and the
// month shown in the booking calendar
const changing = [
  /^durch$/,
  /^die /,
  /^(Januar|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember)$/,
  /^\d{4}$/,
];

// The Familien page and its subpages (since 21 December 2026) together
const pages = [
  "/familien",
  "/familien/so-funktionierts",
  "/familien/angebote",
  "/familien/ansatz",
  "/familien/ueber-uns",
  "/familien/fragen",
  "/familien/eltern-check",
];

async function textsOf(page: Page) {
  const found = new Set<string>();
  for (const path of pages) {
    await page.goto(path);
    const texts = await page.locator("main").evaluate((main) => {
      const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT);
      const list: string[] = [];
      while (walker.nextNode()) {
        const text = walker.currentNode
          .textContent!.replace(/\s+/g, " ")
          .trim();
        if (text.length >= 3) list.push(text);
      }
      return list;
    });
    texts.forEach((text) => found.add(text));
  }
  return [...found];
}

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() =>
    localStorage.setItem("s4l-consent-analytics", "denied"),
  );
});

test("no text of the Familien pages is lost", async ({ page }) => {
  const texts = await textsOf(page);

  if (process.env.UPDATE_TEXT) {
    const kept = texts
      .filter((text) => !changing.some((pattern) => pattern.test(text)))
      .sort();
    writeFileSync(baselineFile, kept.join("\n") + "\n");
    return;
  }

  const baseline = readFileSync(baselineFile, "utf8")
    .split("\n")
    .filter(Boolean);
  const pageText = texts.join("\n");
  const missing = baseline.filter((text) => !pageText.includes(text));
  expect(missing).toEqual([]);
});
