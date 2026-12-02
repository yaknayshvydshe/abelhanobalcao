import { test, expect } from '@playwright/test';

test('viewer 3D renderiza e conta triângulos', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('/design/3d/viewer.html');
  await expect(page.locator('canvas#stage')).toBeVisible();
  await expect(page.locator('#tri')).not.toHaveText('—', { timeout: 15_000 });

  const rendered = await page.evaluate(() => {
    const canvas = document.querySelector('canvas#stage');
    return {
      width: canvas?.width ?? 0,
      height: canvas?.height ?? 0,
      triangles: document.getElementById('tri')?.textContent ?? ''
    };
  });

  expect(rendered.width).toBeGreaterThan(0);
  expect(rendered.height).toBeGreaterThan(0);
  expect(Number(rendered.triangles.replace(/\D/g, ''))).toBeGreaterThan(0);
  expect(errors).toEqual([]);
});
