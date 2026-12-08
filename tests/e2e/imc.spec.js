import { test, expect } from '@playwright/test';

test.describe('Aplicação Meu IMC', () => {
  test('carrega a página inicial', async ({ page }) => {
    await page.goto('/');

    await expect(
      page.getByRole('heading', { name: 'Calcule seu IMC' })
    ).toBeVisible();

    await expect(
      page.getByPlaceholder('Ex.: 72,5')
    ).toBeVisible();

    await expect(
      page.getByPlaceholder('Ex.: 1,75')
    ).toBeVisible();

    await expect(
      page.getByRole('button', { name: 'Calcular IMC' })
    ).toBeVisible();
  });

  test('calcula o IMC pela interface', async ({ page }) => {
    await page.goto('/');

    await page.getByPlaceholder('Ex.: 72,5').fill('70');
    await page.getByPlaceholder('Ex.: 1,75').fill('1,75');

    await page.getByRole('button', { name: 'Calcular IMC' }).click();

    await expect(page.locator('.result')).toBeVisible();
    await expect(page.locator('.result')).toContainText('22,86');
    await expect(page.locator('.result')).toContainText('Peso adequado');
  });
});
