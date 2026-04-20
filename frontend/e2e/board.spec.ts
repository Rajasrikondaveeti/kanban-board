import { test, expect } from '@playwright/test';

test.describe('Kanban Board', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should display the board title', async ({ page }) => {
    await expect(page.getByText('Product Development Board')).toBeVisible();
  });

  test('should display initial columns and cards', async ({ page }) => {
    // Check columns by heading
    await expect(page.getByRole('heading', { name: /Backlog/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /To Do/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /In Progress/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /Review/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /Done/i })).toBeVisible();

    // Check some initial cards
    await expect(page.getByText('Research competitors')).toBeVisible();
    await expect(page.getByText('Design system')).toBeVisible();
  });

  test('should add a new card', async ({ page }) => {
    // Find the Backlog column and click its "Add Card" button
    const backlogColumn = page.getByLabel(/Backlog column/i);
    await backlogColumn.getByRole('button', { name: /Add Card/i }).click();

    // Fill the modal
    await page.getByPlaceholder('What needs to be done?').fill('New E2E Test Task');
    await page.getByPlaceholder('Add some more details...').fill('Details for E2E test task');
    await page.getByRole('button', { name: /Create Card/i }).click();

    // Verify card is added
    await expect(page.getByText('New E2E Test Task')).toBeVisible();
  });

  test('should rename a column', async ({ page }) => {
    const backlogTitle = page.getByRole('heading', { name: /Backlog/i });
    await backlogTitle.click();
    
    // The input should appear
    const input = page.locator('input[value*="Backlog"]');
    await input.fill('Sprint Backlog');
    await input.press('Enter');

    await expect(page.getByRole('heading', { name: /Sprint Backlog/i })).toBeVisible();
  });

  test('should delete a card', async ({ page }) => {
    // Target the "Research competitors" card
    const card = page.locator('div').filter({ hasText: 'Research competitors' }).last();
    await card.getByRole('button', { name: /Delete card/i }).click();

    await expect(page.getByText('Research competitors')).not.toBeVisible();
  });
});
