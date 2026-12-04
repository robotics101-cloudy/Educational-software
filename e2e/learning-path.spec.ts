import { expect, test } from "@playwright/test";

test("a new learner completes the first lesson and sees saved progress", async ({ page }) => {
  test.setTimeout(90_000);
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
  await page.getByRole("button", { name: /start typing/i }).click();
  const drills = ["sit tall breathe easy hands light", "soft shoulders quiet wrists curved fingers", "I sit tall and keep my hands relaxed."];
  for (const [index, drill] of drills.entries()) {
    await typingArea.pressSequentially(drill);
    if (index < drills.length - 1) {
      await page.getByRole("button", { name: /next drill/i }).click();
    }
  }
  await page.getByRole("button", { name: /finish lesson/i }).click();
  await expect(page.getByRole("heading", { name: /lovely bit of progress/i })).toBeVisible({ timeout: 15_000 });
  await expect(page.getByText(/lesson complete/i)).toBeVisible();
  await page.getByRole("link", { name: /back to dashboard/i }).click();
  await expect(page.getByText("1 of 30 lessons")).toBeVisible();
  await page.reload();
  await expect(page.getByText("1 of 30 lessons")).toBeVisible();

  await page.getByRole("link", { name: "Course", exact: true }).click();
  await expect(page.getByRole("link", { name: /meet the home row/i })).toBeVisible();
  await expect(page.getByLabel("Return to home, locked")).toBeVisible();
  await page.goto("/lesson/lesson-01-03");
  await expect(page.getByText("This lesson is not available yet.")).toBeVisible();

  await page.getByRole("link", { name: "Practice", exact: true }).click();
  const practiceText = "I practice typing with a calm and steady rhythm.";
  await page.getByLabel(/your practice text/i).fill(practiceText);
  await page.getByRole("button", { name: /start practice/i }).click();
  await page.getByRole("button", { name: /start typing/i }).click();
  await page.getByRole("textbox", { name: /typing practice area/i }).pressSequentially(practiceText);
  await page.getByRole("button", { name: /save practice/i }).click();
  await expect(page.getByRole("heading", { name: /every attempt teaches/i })).toBeVisible();

  await page.getByRole("link", { name: "Settings", exact: true }).click();
  const fingerHints = page.getByRole("checkbox", { name: /finger hints/i });
  await expect(fingerHints).toBeChecked();
  await fingerHints.uncheck();
  await page.getByRole("button", { name: /save preferences/i }).click();
  await expect(page.getByRole("status").getByText("Your settings have been saved.")).toBeVisible();
});