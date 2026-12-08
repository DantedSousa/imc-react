import { test, expect } from '@playwright/test';

test.describe('Testes funcionais do Meu IMC', () => {
  test('calcula IMC e apresenta o resultado na tela', async ({ page }) => {
    await page.route('**/api/imc', async route => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          imc: 22.86,
          situacao: 'Peso adequado'
        })
      });
    });

    await page.goto('/');
    await page.getByPlaceholder('Ex.: 72,5').fill('70');
    await page.getByPlaceholder('Ex.: 1,75').fill('1,75');
    await page.getByRole('button', { name: 'Calcular IMC' }).click();

    await expect(page.locator('.result')).toBeVisible();
    await expect(page.locator('.result')).toContainText('22,86');
    await expect(page.locator('.result')).toContainText('Peso adequado');
  });

  test('apresenta mensagem quando a API rejeita os dados', async ({ page }) => {
    await page.route('**/api/imc', async route => {
      await route.fulfill({
        status: 400,
        contentType: 'application/json',
        body: JSON.stringify({
          erro: 'Informe peso e altura válidos.'
        })
      });
    });

    await page.goto('/');
    await page.getByPlaceholder('Ex.: 72,5').fill('700');
    await page.getByPlaceholder('Ex.: 1,75').fill('1,75');
    await page.getByRole('button', { name: 'Calcular IMC' }).click();

    await expect(page.getByRole('status')).toContainText(
      'Informe peso e altura válidos.'
    );
  });
});
