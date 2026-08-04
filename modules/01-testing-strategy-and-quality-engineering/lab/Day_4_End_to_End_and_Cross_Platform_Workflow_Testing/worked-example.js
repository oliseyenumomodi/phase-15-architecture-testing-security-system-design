test("operator can approve a valid stock transfer", async ({ page }) => {
  await page.goto("/transfers");
  await page.getByRole("button", { name: "Review transfer TRF-1001" }).click();
  await page.getByRole("button", { name: "Approve transfer" }).click();
  await expect(page.getByRole("status")).toHaveText("Transfer approved");
});
