import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('statistic：数值与趋势渲染', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);
  await captureStep(page, testInfo, '01-entry');

  await page.locator('.u-statistic__trend').first().scrollIntoViewIfNeeded();
  await expect(page.locator('.u-statistic__trend').first()).toBeVisible();
  await captureStep(page, testInfo, '02-trend');

  expect(errors).toEqual([]);
});
