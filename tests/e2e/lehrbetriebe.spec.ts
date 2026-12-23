import { expect, test } from "@playwright/test";
import { appointments } from "../../src/content/booking";
import { site } from "../../src/lib/site";

const check = "/lehrbetriebe/check";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() =>
    localStorage.setItem("s4l-consent-analytics", "denied"),
  );
});

// Decision by Diego, 22 December 2026
test("start page offers Familien and Lehrbetriebe", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("link", { name: /Skills Tuning Familien/ }),
  ).toBeVisible();
  await expect(page.getByText(/Schulen|Vereine/)).toHaveCount(0);
  await page.getByRole("link", { name: /Skills Tuning Lehrbetriebe/ }).click();
  await expect(page).toHaveURL(/\/lehrbetriebe$/);
});

test("Schulen and Vereine lead to the start page", async ({ page }) => {
  for (const path of ["/schulen", "/vereine"]) {
    await page.goto(path);
    await expect(page).toHaveURL(/:\d+\/$/);
  }
  const paths = JSON.stringify(site);
  expect(paths).not.toMatch(/schulen|vereine/);
});

test("menu, footer and buttons stay with the companies", async ({
  page,
  isMobile,
}) => {
  await page.goto("/lehrbetriebe");
  for (const link of [
    page.locator("#hero a[href^='/']"),
    page.locator("[data-header-cta]"),
    page.locator("footer").getByRole("link", { name: /Check buchen/ }),
  ]) {
    await expect(link).toHaveAttribute("href", check);
  }
  await expect(page.locator("[data-whatsapp]")).toHaveAttribute(
    "href",
    /Lehrbetriebe/,
  );
  if (isMobile) await page.getByRole("button", { name: "Menü öffnen" }).click();
  const menu = isMobile ? page.getByRole("dialog") : page.locator("header");
  await expect(menu.locator("nav a[href^='/familien']")).toHaveCount(0);
  await menu.getByRole("link", { name: "Unser Ansatz" }).click();
  await expect(page).toHaveURL(/\/lehrbetriebe\/ansatz$/);
});

test("the promise switches between Lernende and Lehrbetrieb", async ({
  page,
}) => {
  await page.goto("/lehrbetriebe");
  const section = page.locator("#versprechen");
  await section.getByRole("tab", { name: "Lehrbetrieb" }).click();
  await expect(
    section.getByText("Sie sehen früh, wenn etwas nicht passt."),
  ).toBeVisible();
  await section.getByRole("tab", { name: "Lernende" }).click();
  await expect(
    section.getByText("Sie haben jemanden, dem sie es sagen dürfen."),
  ).toBeVisible();
});

test("three offers, each leads to the check", async ({ page }) => {
  await page.goto("/lehrbetriebe/angebote");
  const offers = page.locator("#angebote");
  await expect(offers.getByRole("tab")).toHaveCount(3);
  await offers.scrollIntoViewIfNeeded();
  for (const [station, title] of [
    ["Abschluss", "Ihre Lernenden gehen mit Selbstvertrauen in die Prüfung."],
    ["Lehrstart", "Ihre neuen Lernenden kommen gut an."],
    ["Lehrzeit", "Ihre Lernenden haben Halt, wenn es schwierig wird."],
  ]) {
    await offers.getByRole("tab", { name: station }).click();
    await expect(offers.getByRole("heading", { name: title })).toBeInViewport({
      ratio: 1,
    });
  }
  await offers.getByRole("link", { name: "zu Skills Tuning Lehrzeit" }).click();
  await expect(page).toHaveURL(new RegExp(`${check}$`));
});

test("every subpage leads on to the next one", async ({ page }) => {
  await page.goto("/lehrbetriebe/so-funktionierts");
  for (const next of [
    "angebote",
    "ansatz",
    "ueber-uns",
    "fragen",
    "so-funktionierts",
  ]) {
    await page.getByRole("link", { name: /^Weiterlesen/ }).click();
    await expect(page).toHaveURL(new RegExp(`/lehrbetriebe/${next}$`));
  }
});

test("a company can book the check", async ({ page }) => {
  // Nothing is sent: both calls are answered by the test
  await page.route("**/api/calendar/available-slots**", (route) =>
    route.fulfill({
      json: {
        slots: [
          {
            start: "2027-01-05T08:00:00.000Z",
            end: "2027-01-05T09:30:00.000Z",
            time: "09:00",
          },
        ],
      },
    }),
  );
  let sent: Record<string, string> = {};
  await page.route("**/api/calendar/book", (route) => {
    sent = route.request().postDataJSON();
    return route.fulfill({ json: { success: true } });
  });

  await page.goto(check);
  const section = page.locator("#booking");
  await expect(section.getByText("45 Minuten").first()).toBeVisible();
  await expect(section).not.toContainText("Ihr Kind");
  await section.getByRole("button", { name: "Nächster Monat" }).click();
  await section
    .locator("button:enabled")
    .filter({ hasText: /^(2|3)$/ })
    .first()
    .click();
  await section.getByRole("button", { name: /09:00/ }).click();
  const submit = section.getByRole("button", { name: "Check buchen" });
  await section.getByLabel(/^Name|^Ihr Name/).fill("Test");
  await section.getByLabel(/E-Mail/).fill("test@example.com");
  await section.getByLabel(/Telefon/).fill("0781234567");
  await submit.click();
  expect(sent, "the name of the company is needed").toEqual({});
  await section.getByLabel(/Lehrbetrieb/).fill("Muster AG");
  await submit.click();
  await expect.poll(() => sent.kind).toBe("check");
  expect(sent.company).toBe("Muster AG");
  expect(appointments.check.minutes).toBe(45);
});

// CLAUDE.md 1 and 10
test("no prices, promises or internal words", async ({ page }) => {
  for (const path of [
    "",
    "/so-funktionierts",
    "/angebote",
    "/ansatz",
    "/ueber-uns",
    "/fragen",
    "/check",
  ]) {
    await page.goto(`/lehrbetriebe${path}`);
    const text = await page.locator("body").evaluate((body) => {
      // Reviews are quotes from families and stay as they were written
      body
        .querySelectorAll("#bewertungen, #stimmen, script, style")
        .forEach((element) => element.remove());
      return body.textContent ?? "";
    });
    expect(text).not.toMatch(/Kontingent|Psychologin/);
    expect(text, path).not.toMatch(/Ihr(em|es)? Kind|Eltern-Check/);
    expect(text).not.toMatch(/ß|!/);
  }
});

test("search engines find the words companies look for", async ({
  request,
}) => {
  const html = await (await request.get("/lehrbetriebe/fragen")).text();
  for (const word of [
    "Lehrvertragsauflösungen",
    "Lehrabbruch",
    "Probezeit",
    "Berufsbildner",
    "Berufsmaturität",
    "QV",
  ]) {
    expect(html).toContain(word);
  }
});
