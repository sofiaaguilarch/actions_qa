import { test, expect } from "@playwright/test";

test("UI - visitar JSONPlaceholder y validar página principal", async ({ page }) => {
  // 1. Navegar al sitio principal
  await page.goto("https://jsonplaceholder.typicode.com");

  // 2. Validar que el título principal esté visible
  const title = page.locator("h1");
  await expect(title).toBeVisible();

  // 3. Validar texto
  await expect(title).toHaveText("JSONPlaceholder");

  // 4. Validar que el link a /posts exista
  const postsLink = page.locator('a[href="/posts"]');
  await expect(postsLink).toBeVisible();
});