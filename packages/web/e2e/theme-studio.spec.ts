import { test, expect } from './fixtures';

test('edits live components, then restores a named theme after reload', async ({ page }) => {
  await page.goto('/');
  const studio = page.getByTestId('theme-studio');
  await expect(studio).toBeVisible();
  await studio.getByRole('button', { name: 'Teal' }).click();
  await studio.getByText('dark', { exact: true }).click();
  await studio.getByRole('slider', { name: 'Corner radius' }).fill('12');
  await studio.getByRole('button', { name: 'Elements' }).click();
  await studio.getByText('elevated', { exact: true }).click();
  await expect(page.locator('.home-shortcut').first()).toHaveCSS('border-radius', '12px');
  await expect(page.locator('.home-shortcut').first()).not.toHaveCSS('box-shadow', 'none');
  await studio.getByRole('button', { name: 'Save preset' }).click();
  await studio.getByLabel('Preset name').fill('Evening');
  await studio.getByRole('button', { name: 'Save', exact: true }).click();
  await studio.getByRole('button', { name: 'Reset', exact: true }).click();
  await expect(page.locator('html')).toHaveAttribute('data-cards', 'outlined');
  await page.reload();
  await studio.getByRole('button', { name: 'Saved' }).click();
  await studio.getByRole('button', { name: /^Evening/ }).click();
  await page.getByTestId('browse-rules').click();
  await expect(page).toHaveURL(/\/factions$/);
  await expect(studio).toBeVisible();
  await expect(page.getByRole('link', { name: /^Space Marines / }).first()).toHaveCSS(
    'border-radius',
    '12px'
  );
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-cards', 'elevated');
  await expect(page.locator('html')).toHaveClass(/dark/);
});

test('opens a narrow studio and returns focus on Escape', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 844 });
  await page.goto('/');
  const customize = page.getByRole('button', { name: 'Customize' });
  await customize.click();
  const studio = page.getByRole('dialog', { name: 'Theme studio' });
  await expect(studio).toBeVisible();
  await studio.getByRole('button', { name: 'Soft' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-density', 'roomy');
  await page.keyboard.press('Escape');
  await expect(studio).toBeHidden();
  await expect(customize).toBeFocused();
});

test('keeps weapon names separate from stats with the studio docked', async ({ page }) => {
  await page.setViewportSize({ width: 1230, height: 820 });
  await page.goto('/faction/astra-militarum/datasheet/cadian-heavy-weapons-squad');
  await page.getByRole('button', { name: 'Theme studio', exact: true }).click();
  const table = page.locator('table').first();
  await expect(table).toBeVisible();
  await page.getByRole('slider', { name: 'Text size' }).fill('120');
  const widths = await table.evaluate((node) => ({
    name: node.querySelector('th')!.clientWidth,
    table: node.clientWidth,
    parent: node.parentElement!.clientWidth
  }));
  expect(widths.name).toBeGreaterThan(100);
  expect(widths.table).toBeLessThanOrEqual(widths.parent);
});
