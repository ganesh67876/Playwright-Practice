import { test, expect, Page } from '@playwright/test';

async function confirmDeletion(page: Page, heading: string) {
  const dialog = page.getByRole('dialog');

  await expect(dialog).toBeVisible();

  await expect(
    dialog.getByRole('heading', { name: heading })
  ).toBeVisible();

  await dialog.getByRole('button', { name: 'Delete' }).click();
}