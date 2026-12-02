import { test, expect } from '@playwright/test';

test('home em português, rodapé sem resíduo e selo único', async ({ page }) => {
  const pageErrors = [];
  page.on('pageerror', (error) => pageErrors.push(error.message));

  await page.goto('/pt/');
  await expect(page).toHaveTitle(/Beeletronic/i);

  const body = await page.locator('body').innerText();
  expect(body).not.toContain('якнайшвидше');
  expect(body).not.toContain('Bee v1.0 Flash');
  expect(body).toContain('bee-1.0-flash');

  expect(pageErrors).toEqual([]);
});

test('home em espanhol responde', async ({ page }) => {
  const response = await page.goto('/es/');
  expect(response?.status()).toBe(200);
  await expect(page).toHaveTitle(/Beeletronic/i);
  await expect(page.locator('.nav__brand')).toBeVisible();
});

test('celular não tem rolagem horizontal', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/pt/');
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(1);
});
