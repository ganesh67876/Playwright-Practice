import { test, expect } from '@playwright/test';

test('confirm batch deletion', async ({ page }) => {
  await page.goto(
    'https://clickscan-fe-sit-454668688783.us-south1.run.app/login'
  );

  await page.getByPlaceholder('Enter username').fill('Ganesh');
  await page.getByPlaceholder('Enter password').fill('Ganesh123*#');
  await page.locator('button[type="submit"]').click();

  await expect(page.getByText('Dashboard')).toBeVisible();

  await page.locator("//span[contains(text(),'Client')]").click();
  await page.locator("//span[contains(text(),'Batch Management')]").click();

  const batchRow = page.getByRole('row').filter({
    hasText: 'Terralogic',
  });

  await expect(batchRow).toBeVisible();

  await batchRow.getByRole('img', { name: 'delete' }).click();

  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();

  await expect(dialog.getByText('Delete Batch')).toBeVisible();

  // Uncomment only when you intend to delete this batch.
  // await dialog.getByRole('button', { name: 'Delete' }).click();
});