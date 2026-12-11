import { spawn } from "node:child_process";

const PORT = 3100;
const BASE_URL = `http://localhost:${PORT}`;
const STARTUP_TIMEOUT_MS = 30_000;

async function waitForServer() {
  const deadline = Date.now() + STARTUP_TIMEOUT_MS;

  while (Date.now() < deadline) {
    try {
      await fetch(BASE_URL);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }

  throw new Error(`O servidor não respondeu em ${STARTUP_TIMEOUT_MS} ms.`);
}

export default async function setup({ provide }) {
  // O `next start` roda em modo de produção e não lê o `.env.development`
  // sozinho; carrega as credenciais do banco local para o servidor de testes.
  process.loadEnvFile(".env.development");

  // Usa o build gerado por `next build` (rodado pelo script `npm test`).
  const server = spawn("npx", ["next", "start", "--port", String(PORT)], {
    stdio: "inherit",
    // Cria um grupo de processos para encerrar o `next start` junto com o `npx`.
    detached: true,
  });

  try {
    await waitForServer();
  } catch (error) {
    process.kill(-server.pid, "SIGTERM");
    throw error;
  }

  provide("baseUrl", BASE_URL);

  return () => {
    process.kill(-server.pid, "SIGTERM");
  };
}
