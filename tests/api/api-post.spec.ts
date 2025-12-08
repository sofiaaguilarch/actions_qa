import { test, expect } from "@playwright/test";

test("API - obtener lista", async ({ request }) => {
  // Llamada a la API
  const response = await request.get("https://jsonplaceholder.typicode.com/posts");
  
  expect(response.status()).toBe(200);

  // Convertir a JSON
  const json = await response.json();

  // Validar que es array
  expect(Array.isArray(json)).toBe(true);
  expect(json.length).toBeGreaterThan(0);

  // Validar contenido
  for (const item of json) {
    expect(item).toHaveProperty("userId");
    expect(item).toHaveProperty("id");
    expect(item).toHaveProperty("title");
  }
});
