import { describe, expect, inject, test } from "vitest";

const baseUrl = inject("baseUrl");

describe("GET /api/v1/status", () => {
  test("retorna 200 com o estado atual do banco de dados", async () => {
    const response = await fetch(`${baseUrl}/api/v1/status`);
    const body = await response.json();

    expect(response.status).toBe(200);

    const parsedUpdatedAt = new Date(body.updated_at).toISOString();
    expect(body.updated_at).toBe(parsedUpdatedAt);

    expect(body.dependencies.database).toEqual({
      version: "19.0",
      max_connections: 100,
      // Apenas a conexão que a própria rota usou para contar.
      opened_connections: 1,
    });
  });
});

describe("GET /api/v1/status sem verificação", () => {
  test("não verifica nada", async () => {
    await fetch(`${baseUrl}/api/v1/status`);
  });
});
