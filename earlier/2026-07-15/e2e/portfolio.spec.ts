import { expect, test } from "@playwright/test";

test("renders the living workbench without horizontal overflow", async ({
  page,
}) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", {
      level: 1,
      name: /I build ideas into useful digital products/i,
    }),
  ).toBeVisible();
  await expect(page.getByRole("button", { name: "Interface" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  expect(overflow).toBeLessThanOrEqual(1);
});

test("routes portfolio-agent questions to documented sources", async ({
  page,
}) => {
  await page.goto("/");

  await page
    .getByRole("button", { name: "Which projects use agentic AI?" })
    .click();

  await expect(
    page.getByText(/does not currently claim a deployed agentic-AI product/i),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: /Placement Prep AI/i }).last(),
  ).toBeVisible();
});

test("opens and closes the command menu from the keyboard", async ({
  page,
}) => {
  await page.goto("/");
  await page.keyboard.press("Control+K");

  const dialog = page.getByRole("dialog", { name: "Quick navigation" });
  await expect(dialog).toBeVisible();
  await expect(
    page.getByRole("button", { name: /View projects/i }),
  ).toBeFocused();

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("cycles and persists the three-palette theme system", async ({ page }) => {
  await page.goto("/");
  const palette = page
    .getByRole("button", { name: /Palette: midnight/i })
    .first();
  await expect(palette).toBeVisible();
  await palette.click();
  await expect(page.locator("html")).toHaveAttribute("data-palette", "solar");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-palette", "solar");
});

test("publishes the Now, Uses, Reading, and RSS surfaces", async ({
  page,
  request,
}) => {
  for (const path of ["/now", "/uses", "/reading"]) {
    const response = await page.goto(path);
    expect(response?.ok()).toBeTruthy();
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  }
  const rss = await request.get("/rss.xml");
  expect(rss.ok()).toBeTruthy();
  expect(rss.headers()["content-type"]).toContain("application/rss+xml");
});

test("unlocks the hidden signal lab with the Konami sequence", async ({
  page,
}) => {
  await page.goto("/");
  for (const key of [
    "ArrowUp",
    "ArrowUp",
    "ArrowDown",
    "ArrowDown",
    "ArrowLeft",
    "ArrowRight",
    "ArrowLeft",
    "ArrowRight",
    "b",
    "a",
  ])
    await page.keyboard.press(key);
  await expect(page).toHaveURL(/\/lab\?unlocked=1/);
  await expect(
    page.getByRole("heading", { name: "Route the signal." }),
  ).toBeVisible();
});

test("honors reduced-motion preferences", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "reduced-motion");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  const duration = await page
    .locator(".route-transition-line")
    .evaluate((node) =>
      Number.parseFloat(getComputedStyle(node).animationDuration),
    );
  expect(duration).toBeLessThanOrEqual(0.00001);
});
