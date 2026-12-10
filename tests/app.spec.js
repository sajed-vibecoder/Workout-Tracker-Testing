
const { test, expect } = require('@playwright/test');

test('Weight and rep increments work and survive reload', async ({ page }) => {
  await page.goto('/');
  await page.waitForTimeout(500);

  await page.locator('[data-d="0"]').click();
  await page.locator('[data-tg="0"]').click();

  const weight = page.locator('input[data-f="w"][data-x="0"][data-i="0"]');
  const reps = page.locator('input[data-f="r"][data-x="0"][data-i="0"]');

  await weight.fill('20');
  await reps.fill('8');

  await page.locator('button[data-adj="w"][data-dl="2.5"][data-x="0"][data-i="0"]').click();
  await page.locator('button[data-adj="r"][data-dl="1"][data-x="0"][data-i="0"]').click();

  await expect(weight).toHaveValue('22.5');
  await expect(reps).toHaveValue('9');

  await page.waitForTimeout(800);
  await page.reload();
  await page.waitForTimeout(500);

  await page.locator('[data-d="0"]').click();
  await page.locator('[data-tg="0"]').click();

  await expect(page.locator('input[data-f="w"][data-x="0"][data-i="0"]')).toHaveValue('22.5');
  await expect(page.locator('input[data-f="r"][data-x="0"][data-i="0"]')).toHaveValue('9');
});

test('Completed workouts are saved to workout history', async ({ page }) => {
  await page.goto('/');
  await page.waitForTimeout(500);

  await page.locator('[data-d="0"]').click();
  await page.locator('[data-tg="0"]').click();

  await page.locator('input[data-f="w"][data-x="0"][data-i="0"]').fill('25');
  await page.locator('input[data-f="r"][data-x="0"][data-i="0"]').fill('8');

  await page.locator('[data-ck="0,0"]').click();

  await expect(page.locator('#fin')).toBeEnabled();
  await page.locator('#fin').click();

  await page.locator('[aria-label="Training calendar"]').click();

  await expect(page.getByText('1 workouts logged')).toBeVisible();
});
