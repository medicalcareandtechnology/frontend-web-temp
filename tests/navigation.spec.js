import { test, expect } from '@playwright/test';

test.describe('MCT MedTech App Tests', () => {
  test('should navigate to /shop', async ({ page }) => {
    await page.goto('/');

    const shopLink = page.getByRole('link', { name: /shop/i }).first();
    await shopLink.click();

    await expect(page).toHaveURL(/.*shop/);
    await expect(page.getByText(/PRE-ORDER Ease Band/i).first()).toBeVisible();
  });

  test('should render redesigned home sections and interactive philosophy panel', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByText(/Thoughtful people\. Meaningful/i)).toBeVisible();
    await expect(page.locator('#philosophy')).toBeVisible();

    // Switch active question in the redesigned Questions section
    await page.getByRole('button', { name: /What Do We Build\?/i }).first().click();
    await expect(page.getByText(/accessible technology that addresses real-world challenges/i)).toBeVisible();

    await expect(page.getByText(/Relief, Designed Around You/i)).toBeVisible();
    await expect(page.getByText('45°C', { exact: true })).toBeVisible();
    await expect(page.getByText(/Care that moves at the/i)).toBeVisible();
  });

  test('should open and close chatbot modal', async ({ page }) => {
    await page.goto('/');

    const chatBtn = page.getByLabel('Open Chat').first();
    await expect(chatBtn).toBeVisible();
    await chatBtn.click();

    const chatbotHeader = page.getByRole('heading', { name: 'Ask Me' });
    await expect(chatbotHeader).toBeVisible();
    await expect(page.getByText(/Welcome to the world of MCT/i)).toBeVisible();

    const closeBtn = page.getByLabel('Close');
    await closeBtn.click();
    await expect(chatbotHeader).toBeHidden();
  });

  test('should submit contact form successfully', async ({ page }) => {
    await page.route('**/api/contact', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ success: true }),
      });
    });

    await page.route('**/macros/s/**', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ success: true }),
      });
    });

    await page.goto('/contact');

    await page.fill('#name', 'QA Tester');
    await page.fill('#email', 'tester@example.com');
    await page.fill('#phone', '9876543210');
    await page.fill('#message', 'This is an automated test message.');

    const submitBtn = page.getByRole('button', { name: /send message/i });
    await submitBtn.click();

    await expect(page.getByText('Message sent successfully')).toBeVisible();
  });

  test('should navigate across main pages', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/MCT/i);

    await page.goto('/team');
    await expect(page).toHaveURL(/.*team/);

    await page.goto('/');
    const contactLink = page.getByRole('link', { name: /^contact$/i }).first();
    await contactLink.click();
    await expect(page).toHaveURL(/.*contact/);
  });
});
