import { expect, test } from "@playwright/test";

test("hero video starts by itself, also with reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/familien");
  await expect(page.locator("#hero video")).toBeAttached({ timeout: 10_000 });
  await expect(page.locator("#hero video")).toHaveAttribute("loop", "");
});

test("hero shows video and button on the first screen", async ({ page }) => {
  await page.goto("/familien");
  const video = page.locator("#hero video");
  await expect(video).toBeAttached({ timeout: 10_000 });

  const large = page.viewportSize()!.width >= 1024;
  await expect(video).toHaveAttribute(
    "src",
    large ? "/videos/unterricht-gross.mp4" : "/videos/unterricht.mp4",
  );
  await expect(video).toBeInViewport({ ratio: 0.9 });
  await expect(
    page.locator("#hero").getByRole("link", {
      name: "Kommt Ihre Hilfe bei Ihrem Kind an?",
    }),
  ).toBeInViewport({ ratio: 1 });
});

test("review row moves by itself and stops on hover", async ({
  page,
  hasTouch,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/familien");
  const track = page.locator("#bewertungen .animate-marquee");
  const state = () =>
    track.evaluate((element) => getComputedStyle(element).animationPlayState);

  expect(await state()).toBe("running");
  if (hasTouch) return;
  await page.locator("#bewertungen [role=group]").hover();
  expect(await state()).toBe("paused");
});

test("large reviews change only when clicked", async ({ page }) => {
  await page.goto("/familien/ueber-uns");
  const section = page.locator("#stimmen");
  await section.scrollIntoViewIfNeeded();

  await expect(section.getByText("1 von 3")).toBeVisible();
  await section.getByRole("button", { name: "Nächste Stimme zeigen" }).click();
  await expect(section.getByText("2 von 3")).toBeVisible();
});

test("headline types one school step after the other", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/familien");
  const typed = page.locator("[data-typed-words]");
  const height = () =>
    page.locator("#hero").evaluate((element) => element.clientHeight);
  const before = await height();
  for (const word of ["die Primar.", "die Sek.", "das Gymi.", "die Lehre."]) {
    await expect(typed).toContainText(word, { timeout: 8_000 });
    expect(await height(), "nothing below jumps").toBe(before);
  }
  await expect(typed).toContainText("die Primar.", { timeout: 8_000 });
  await expect(page.locator("h1 .sr-only")).toContainText("das Gymi und die");
});
