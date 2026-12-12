import { test, expect } from '@playwright/test';
import { read, utils } from 'xlsx';

test('review and export on desktop or touch', async ({ page }, info) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  const click = async (name: string) => page.getByRole('button', { name, exact: true }).click();
  async function inspect(stage: string) {
    await page.evaluate(() => document.fonts.ready);
    const { overflow, height } = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth - innerWidth,
      height: document.body.scrollHeight,
    }));
    expect(overflow, stage).toBeLessThanOrEqual(0);
    if (stage === 'work' || stage === 'period') {
      const heights = await page
        .locator('.local-files select:visible')
        .evaluateAll((nodes) => nodes.map((n) => n.getBoundingClientRect().height));
      expect(heights.length, stage).toBeGreaterThan(0);
      expect(Math.min(...heights), stage).toBeGreaterThanOrEqual(44);
    }
    console.log(info.project.name, stage, height);
    await page.screenshot({ path: info.outputPath(stage + '.png'), fullPage: true, scale: 'css' });
  }
  await page.goto('/demo/?view=files');
  await expect(page.getByRole('heading', { name: '1. Add your exports' })).toBeVisible();
  await inspect('files');
  for (const [kind, label] of [
    ['work', 'Approved work'],
    ['invoices', 'Posted invoices & credits'],
    ['rates', 'Approved contract rates'],
  ]) {
    await page
      .getByLabel('Local ' + label, { exact: true })
      .setInputFiles('public/examples/agency-evaluation/' + kind + '.xlsx');
    await click('Use selected worksheet');
  }
  await inspect('added');
  await click('Review columns');
  for (const kind of ['work', 'invoices', 'rates']) {
    await expect(page.locator('.local-mapping')).toContainText(kind + '.xlsx');
    await inspect(kind);
    await page.getByRole('button', { name: /^Confirm .* mapping$/ }).click();
  }
  await click('Confirm period');
  await click('Use dates found in work records');
  await page.getByLabel('Reporting timezone').selectOption('America/New_York');
  await page.getByLabel('Files current through', { exact: false }).fill('2026-10-14T12:00');
  await page.getByLabel('Billing cutoff (America/New_York)').fill('2026-10-13T12:00');
  await page.getByLabel('Rate author reference').fill('AUTHOR-1');
  await page.getByLabel('Independent approver reference').fill('APPROVER-2');
  for (const item of await page.locator('#period-confirmation [type=checkbox]').all()) await item.check();
  await inspect('period');
  await click('Review setup');
  await page.getByLabel(/I’m authorized to test/).check();
  await page.getByRole('button', { name: 'Validate files locally' }).click();
  await expect(page.getByText('$460.00', { exact: true })).toBeVisible();
  await inspect('results');
  await page.getByLabel(/I checked the counts/).check();
  await page.getByRole('button', { name: 'Open findings & report' }).click();
  await expect(page.getByText('6 of 8 shifts rule-checked')).toBeVisible();
  await expect(page.locator('.overview-findings')).toContainText('1 shift / 8 hours');
  await expect(page.locator('.overview-findings')).not.toContainText('Not available');
  await inspect('workspace');
  await click('Download report');
  await expect(page.getByRole('dialog')).toContainText('Non-hourly invoice lines');
  const event = page.waitForEvent('download');
  await click('Download Excel');
  const file = await event;
  const stream = await file.createReadStream(),
    parts: Buffer[] = [];
  for await (const part of stream!) parts.push(part);
  const report = read(Buffer.concat(parts), { type: 'buffer' });
  const overview = Object.fromEntries(
    utils.sheet_to_json<[string, number]>(report.Sheets.Overview, { header: 1 }).slice(1),
  );
  expect(overview['Data boundary']).toContain('User-supplied');
  expect(overview['Potential underbilling before review exclusions (USD)']).toBe(460);
  expect(overview['Potential overbilling before review exclusions (USD)']).toBe(24);
  await click('Cancel');
  await page.getByRole('link', { name: /Review next finding/ }).click();
  await expect(page.getByRole('tab', { name: 'Approved work' })).toBeVisible();
  await inspect('evidence');
  expect(errors).toEqual([]);
});
