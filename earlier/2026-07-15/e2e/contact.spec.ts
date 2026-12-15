import { expect, test } from "@playwright/test";

async function completeForm(
  page: import("@playwright/test").Page,
  subject: string,
) {
  await page.goto("/contact");
  await page.getByLabel("Name").fill("Portfolio Visitor");
  await page.getByLabel("Email").fill("visitor@example.com");
  await page.getByLabel("Subject").fill(subject);
  await page
    .getByLabel("Message")
    .fill(
      "I am testing the contact experience with a valid message that is long enough.",
    );
  const formStartedAt = page.locator('input[name="formStartedAt"]');
  await expect(formStartedAt).not.toHaveValue("0");
  await formStartedAt.evaluate((element) => {
    (element as HTMLInputElement).value = String(Date.now() - 5_000);
  });
  await page.getByRole("button", { name: "Send message" }).click();
}

test("shows the delivered state after a successful mocked send", async ({
  page,
}) => {
  await completeForm(page, "Browser success");
  await expect(page.getByRole("status")).toContainText("Message delivered");
  await expect(page.getByLabel("Name")).toHaveValue("");
});

test("preserves values and offers email fallback after a mocked failure", async ({
  page,
}) => {
  await completeForm(page, "[Test] Delivery failure");
  await expect(page.getByRole("status")).toContainText(
    "could not be delivered",
  );
  await expect(
    page.getByRole("link", { name: "Continue in email app" }),
  ).toBeVisible();
  await expect(page.getByLabel("Name")).toHaveValue("Portfolio Visitor");
});
