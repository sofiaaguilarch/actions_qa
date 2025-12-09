import { test, expect } from "@playwright/test";

test("UI - visitar JSONPlaceholder y validar página principal", async ({ page }) => {
  // 1. Navegar a la página principal
  await page.goto("https://jsonplaceholder.typicode.com/");

  // 2. Seleccionar el H1 específico por texto
  const title = page.getByRole("heading", { name: "JSONPlaceholder" });

  // 3. Validar que esté visible
  await expect(title).toBeVisible();

  // 4. Validar texto exacto
  await expect(title).toHaveText("JSONPlaceholder");
});
