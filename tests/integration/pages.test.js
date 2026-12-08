import { describe, expect, inject, test } from "vitest";

const baseUrl = inject("baseUrl");

describe("GET /", () => {
  test("retorna 200 com o título Em Construção", async () => {
    const response = await fetch(`${baseUrl}/`);
    const html = await response.text();

    expect(response.status).toBe(200);
    // Verifica o <h1>, e não o HTML inteiro: o <title> da página também
    // contém "Em Construção" e mascararia uma quebra no conteúdo.
    expect(html).toMatch(/<h1[^>]*>Em Construção<\/h1>/);
  });
});

describe("GET em um endereço inexistente", () => {
  test("retorna 404", async () => {
    const response = await fetch(`${baseUrl}/endereco-que-nao-existe`);

    expect(response.status).toBe(404);
  });
});
