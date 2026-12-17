import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('statistic：无值与空字符串按空文本渲染', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/?coverage=1');
  const scope = page.locator('#coverage-statistic');
  await expect(scope.locator('.u-statistic')).toHaveCount(2);

  const undefinedStat = scope.locator('#coverage-statistic-undefined');
  const emptyStat = scope.locator('#coverage-statistic-empty');
  await expect(undefinedStat.locator('.u-statistic__title')).toHaveText('无值');
  await expect(undefinedStat.locator('.u-statistic__value')).toHaveText('');
  await expect(emptyStat.locator('.u-statistic__value')).toHaveText('');

  await scope.scrollIntoViewIfNeeded();
  await captureStep(page, testInfo, '01-empty-values', {
    selector: '#coverage-statistic-undefined',
  });

  expect(errors).toEqual([]);
});
