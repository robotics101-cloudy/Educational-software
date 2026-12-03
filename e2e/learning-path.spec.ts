import { expect, test } from "@playwright/test";

test("a new learner completes the first lesson and sees saved progress", async ({ page }) => {
  const email = `learner-${Date.now()}@typepath.test`;
  await page.goto("/");
  await page.getByRole("link", { name: /start your free course/i }).click();
  await page.getByLabel("Your name").fill("Taylor Learner");
  await page.getByLabel("Email address").fill(email);
  await page.getByLabel("Password").fill("CarefulTyping42");
  await page.getByRole("button", { name: /create your free account/i }).click();

  await expect(page.getByRole("heading", { name: /find your starting point/i })).toBeVisible();
  await page.getByRole("button", { name: /build my learning path/i }).click();
  await expect(page.getByRole("heading", { name: /welcome back, taylor/i })).toBeVisible();
  await page.getByRole("link", { name: /continue lesson/i }).click();
  await expect(page.getByRole("heading", { name: "A seat for your hands" })).toBeVisible();
  await page.getByRole("button", { name: /start lesson/i }).click();

  const typingArea = page.getByRole("textbox", { name: /typing practice area/i });
  const drills = ["sit tall breathe easy hands light", "soft shoulders quiet wrists curved fingers", "I sit tall and keep my hands relaxed."];
  for (const [index, drill] of drills.entries()) {
    await typingArea.pressSequentially(drill);
    if (index < drills.length - 1) {
      await page.getByRole("button", { name: /next drill/i }).click();
    }
  }
  await page.getByRole("button", { name: /finish lesson/i }).click();
  await expect(page.getByRole("heading", { name: /lovely bit of progress/i })).toBeVisible();
  await expect(page.getByText(/lesson complete/i)).toBeVisible();
  await page.getByRole("link", { name: /back to dashboard/i }).click();
  await expect(page.getByText("1 of 30 lessons")).toBeVisible();
  await page.reload();
  await expect(page.getByText("1 of 30 lessons")).toBeVisible();
});