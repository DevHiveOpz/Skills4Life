import { expect, test, type Locator, type Page } from "@playwright/test";

const denyConsent = (page: Page) =>
  page.addInitScript(() =>
    localStorage.setItem("s4l-consent-analytics", "denied"),
  );

const check = "/familien/eltern-check";

// Each link must work again and again, not only on the first click
async function followRepeatedly(
  page: Page,
  start: string,
  link: () => Locator,
  target: string,
) {
  for (let round = 1; round <= 3; round += 1) {
    await page.goto(start);
    await link().click();
    await expect(page).toHaveURL(new RegExp(`${target}$`));
  }
}

test.describe("buttons work on every click", () => {
  test.beforeEach(async ({ page }) => {
    await denyConsent(page);
  });

  test("hero button leads to the Eltern-Check", async ({ page }) => {
    await followRepeatedly(
      page,
      "/familien",
      () => page.locator(`#hero a[href='${check}']`),
      check,
    );
    await expect(page.locator("#standortbestimmung")).toBeVisible();
  });

  for (const [href, label] of [
    ["/familien/so-funktionierts", "So funktioniert's"],
    ["/familien/angebote", "Angebote"],
    ["/familien/ansatz", "Unser Ansatz"],
    ["/familien/ueber-uns", "Über uns"],
    ["/familien/fragen", "Fragen"],
    ["/familien", "Familien"],
  ]) {
    test(`header link to ${label}`, async ({ page, isMobile }) => {
      test.skip(isMobile, "Desktop header");
      await followRepeatedly(
        page,
        "/familien/angebote",
        () => page.locator(`header nav a[href="${href}"]`),
        href,
      );
      await expect(page.locator("h1")).toHaveCount(1);
    });
  }

  test("footer link", async ({ page }) => {
    await followRepeatedly(
      page,
      "/familien",
      () => page.locator(`footer a[href='${check}']`),
      check,
    );
  });

  test("next step stays visible while scrolling", async ({ page }) => {
    await page.goto("/familien");
    const button = page.locator("[data-header-cta]");
    const height = await page.evaluate(() => document.body.scrollHeight);
    for (const part of [0, 0.25, 0.5, 0.75, 1]) {
      await page.evaluate(
        (top) => window.scrollTo({ top, behavior: "instant" }),
        height * part,
      );
      await expect(button).toBeInViewport({ ratio: 1 });
    }
    await followRepeatedly(page, "/familien/fragen", () => button, check);
  });

  test("phone menu links", async ({ page, isMobile }) => {
    test.skip(!isMobile, "Phones only");
    await page.goto("/familien");
    for (const [label, target] of [
      ["Unser Ansatz", "/familien/ansatz"],
      ["Über uns", "/familien/ueber-uns"],
      ["Kommt Ihre Hilfe bei Ihrem Kind an?", check],
      ["Familien", "/familien"],
    ]) {
      await page.getByRole("button", { name: "Menü öffnen" }).click();
      await page
        .getByRole("dialog")
        .getByRole("link", { name: label, exact: true })
        .click();
      await expect(page.getByRole("dialog")).toHaveCount(0);
      await expect(page).toHaveURL(new RegExp(`${target}$`));
    }
    await page.getByRole("button", { name: "Menü öffnen" }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
  });

  test("every subpage leads on to the next one", async ({ page }) => {
    await page.goto("/familien/so-funktionierts");
    for (const next of [
      "/familien/angebote",
      "/familien/ansatz",
      "/familien/ueber-uns",
      "/familien/fragen",
      "/familien/so-funktionierts",
    ]) {
      await page.getByRole("link", { name: /^Weiterlesen/ }).click();
      await expect(page).toHaveURL(new RegExp(`${next}$`));
    }
  });

  test("assessment can be started, left and started again", async ({
    page,
  }) => {
    await page.goto(check);
    const section = page.locator("#standortbestimmung");
    for (let round = 1; round <= 3; round += 1) {
      await section.getByRole("button", { name: "Jetzt starten" }).click();
      const next = section.getByRole("button", { name: "Weiter" });
      await section.getByRole("button", { name: /Elternteil/ }).click();
      await expect(next).toBeEnabled();
      await section.getByRole("button", { name: "Zurück" }).click();
    }
  });

  test("booking is hidden until the result, a direct link shows it", async ({
    page,
  }) => {
    await page.goto(check);
    await expect(page.locator("#booking")).toBeHidden();
    await page.goto(`${check}#booking`);
    await expect(page.locator("#booking")).toBeVisible();
  });

  test("booking calendar changes month in both directions", async ({
    page,
  }) => {
    await page.goto(`${check}#booking`);
    const section = page.locator("#booking");
    const month = section.getByText(/\b20\d\d\b/).first();
    const first = await month.innerText();
    await section.getByRole("button", { name: "Nächster Monat" }).click();
    await expect(month).not.toHaveText(first);
    await section.getByRole("button", { name: "Vorheriger Monat" }).click();
    await expect(month).toHaveText(first);
  });

  test("large reviews can be clicked through in a circle", async ({ page }) => {
    await page.goto("/familien/ueber-uns");
    const section = page.locator("#stimmen");
    const next = section.getByRole("button", { name: "Nächste Stimme zeigen" });
    for (const expected of ["2 von 3", "3 von 3", "1 von 3", "2 von 3"]) {
      await next.click();
      await expect(section.getByText(expected)).toBeVisible();
    }
  });

  test("WhatsApp button leads to the business number", async ({ page }) => {
    for (const path of ["/familien", "/familien/angebote", "/impressum"]) {
      await page.goto(path);
      const button = page.locator("[data-whatsapp]");
      await expect(button).toBeInViewport();
      await expect(button).toHaveAttribute(
        "href",
        /^https:\/\/wa\.me\/41798413508\?text=/,
      );
    }
  });
});

test("next step is visible on every page", async ({ page }) => {
  await denyConsent(page);
  for (const path of [
    "/familien/so-funktionierts",
    "/familien/angebote",
    "/familien/ansatz",
    "/familien/ueber-uns",
    "/familien/fragen",
    "/lehrbetriebe",
    "/lehrbetriebe/so-funktionierts",
    "/lehrbetriebe/angebote",
    "/lehrbetriebe/ansatz",
    "/lehrbetriebe/ueber-uns",
    "/lehrbetriebe/fragen",
    "/lehrbetriebe/check",
    "/impressum",
    "/datenschutz",
  ]) {
    await page.goto(path);
    await expect(page.locator("[data-header-cta]")).toBeInViewport({
      ratio: 1,
    });
  }
  await page.goto("/");
  await page
    .getByRole("link", { name: "Kommt Ihre Hilfe bei Ihrem Kind an?" })
    .click();
  await expect(page).toHaveURL(new RegExp(`${check}$`));
});

test("old links to sections land on the new pages", async ({ page }) => {
  await denyConsent(page);
  for (const [old, target] of [
    ["/familien#angebote", "/familien/angebote"],
    ["/familien#fragen", "/familien/fragen"],
    ["/familien#standortbestimmung", check],
    ["/familien#booking", `${check}#booking`],
  ]) {
    await page.goto(old);
    await expect(page).toHaveURL(new RegExp(`${target}$`));
  }
  await expect(page.locator("#booking")).toBeVisible();
});

test("all internal links lead to an existing page", async ({
  page,
  request,
}) => {
  await denyConsent(page);
  const paths = new Set<string>();
  for (const start of [
    "/",
    "/familien",
    "/familien/so-funktionierts",
    "/familien/angebote",
    "/familien/ansatz",
    "/familien/ueber-uns",
    "/familien/fragen",
    "/familien/eltern-check",
    "/lehrbetriebe",
    "/lehrbetriebe/so-funktionierts",
    "/lehrbetriebe/angebote",
    "/lehrbetriebe/ansatz",
    "/lehrbetriebe/ueber-uns",
    "/lehrbetriebe/fragen",
    "/lehrbetriebe/check",
    "/impressum",
  ]) {
    await page.goto(start);
    const hrefs = await page
      .locator("a[href^='/']")
      .evaluateAll((links) =>
        links.map((link) => link.getAttribute("href") ?? ""),
      );
    hrefs.forEach((href) => paths.add(href.split("#")[0] || "/"));
  }
  for (const path of paths) {
    const response = await request.get(path);
    expect(response.status(), path).toBeLessThan(400);
  }
});

test("assessment keeps the answers when sending fails and can be resent", async ({
  page,
}) => {
  await denyConsent(page);
  let status = 500;
  await page.route("**/api/leads", (route) =>
    route.fulfill({ status, json: { success: status === 200 } }),
  );
  await page.goto(check);
  await expect(page.locator("#booking")).toBeHidden();

  const section = page.locator("#standortbestimmung");
  await section.getByRole("button", { name: "Jetzt starten" }).click();
  const weiter = section.getByRole("button", { name: "Weiter" });
  const send = section.getByRole("button", {
    name: /Mein Ergebnis/,
  });

  for (let step = 0; step < 15 && !(await send.isVisible()); step += 1) {
    for (const input of await section
      .locator("input:visible, textarea:visible")
      .all()) {
      const type = await input.getAttribute("type");
      if (type === "email") await input.fill("test@example.com");
      else if (type === "tel") await input.fill("0781234567");
      else if (type !== "checkbox" && type !== "radio")
        await input.fill("Test");
    }
    if (!(await weiter.isEnabled())) {
      await section
        .locator(
          "form button:visible, .grid button:visible, .space-y-3 button:visible",
        )
        .first()
        .click();
    }
    await weiter.click();
  }

  await expect(send).toBeDisabled();
  await section.getByRole("checkbox").first().check();
  await send.click();
  await expect(section.getByRole("alert")).toContainText("nochmals");

  status = 200;
  await send.click();
  await expect(section.getByRole("alert")).toHaveCount(0);
  await expect(send).toHaveCount(0);
  // Only now the booking appears
  await expect(page.locator("#booking")).toBeVisible();
});
