import { test, expect } from '@playwright/test';

test.describe('Testes E2E do Meu IMC', () => {
  const casos = [
    { peso: '80', altura: '2', imc: '20,00' },
    { peso: '100', altura: '2', imc: '25,00' },
    { peso: '120', altura: '2', imc: '30,00' },
    { peso: '99', altura: '2', imc: '24,75' },
  ];

  for (const caso of casos) {
    test(`calcula IMC para ${caso.peso} kg`, async ({ page }) => {
      await page.goto('/');

      await page.getByPlaceholder('Ex.: 72,5').fill(caso.peso);
      await page.getByPlaceholder('Ex.: 1,75').fill(caso.altura);
      await page.getByRole('button', { name: 'Calcular IMC' }).click();

      await expect(page.locator('.result')).toBeVisible();
      await expect(page.locator('.result')).toContainText(caso.imc);
    });
  }

  test('exibe os banners na versão desktop', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');

    const banners = page.locator('.layout--ads > .ad');

    await expect(banners).toHaveCount(2);
    await expect(banners.first()).toBeVisible();
    await expect(banners.last()).toBeVisible();
  });

  test('exibe o banner na versão mobile', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    await expect(page.locator('.mobile-ad .ad')).toBeVisible();
  });
});
