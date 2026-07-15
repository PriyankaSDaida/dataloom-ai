import { expect, test } from "@playwright/test";

test("explores data and returns a grounded AI answer", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Commerce revenue" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Data table" }).click();
  await expect(page.getByRole("table")).toBeVisible();
  await page
    .getByLabel("Ask a question")
    .fill("What is driving revenue growth?");
  await page.locator("form button").click();
  await expect(
    page.getByText("Revenue growth is led by subscriptions"),
  ).toBeVisible();
  await expect(page.getByText("Analysis details")).toBeVisible();
});
