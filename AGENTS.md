# AGENTS.md

Instruções para agentes de IA que trabalham neste repositório.

## Sobre o projeto

**clone-tabnews-ia** é um projeto de estudo cujo objetivo é implementar um clone do
[tabnews.com.br](https://tabnews.com.br) aplicando engenharia de software com o auxílio de IA.

## Stack

- **Next.js** com **App Router** (rotas e páginas no diretório `app/`)
- **React**
- **JavaScript**
- **Node.js**

As versões exatas estão em `package.json` (dependências) e `.nvmrc` (Node). Consulte esses
arquivos em vez de presumir versões.

## Comandos

Os scripts disponíveis estão em `package.json`. Os principais:

```bash
npm install     # instala dependências
npm run dev     # servidor de desenvolvimento
npm run build   # build de produção
npm start       # serve o build de produção
npm test        # faz o build, sobe o servidor, roda os testes (Vitest) e desliga o servidor (requer o banco no ar: `npm run services:up`)
npm run lint          # análise estática com o ESLint
npm run format        # formata o código com o Prettier
npm run format:check  # verifica a formatação sem alterar arquivos
npm run services:up   # sobe o PostgreSQL local no Docker (infra/compose.yaml)
npm run services:stop # para o contêiner do banco
npm run services:down # remove o contêiner do banco
```

## Banco de dados local

PostgreSQL 19.0 rodando no Docker, definido em `infra/compose.yaml`. As credenciais de
desenvolvimento ficam em `.env.development` (somente para uso local).

## Testes

**Toda rota precisa de um teste E2E.** O teste faz requisições HTTP ao servidor de verdade
(subido por `tests/global-setup.js`), que por sua vez acessa o banco de dados de verdade. Não use
mocks do banco nem chame o handler da rota diretamente.

- Os testes ficam em `tests/integration/`, espelhando o caminho da rota (ex.: a rota
  `/api/v1/status` é testada em `tests/integration/api/v1/status/get.test.js`, um arquivo por método HTTP).
- O banco local precisa estar no ar antes de `npm test` (`npm run services:up`); o servidor de
  testes lê as credenciais de `.env.development`.

## Qualidade de código

O projeto usa **Prettier** (formatação) e **ESLint** (análise estática). Antes de concluir uma
alteração:

1. Rode `npm run format:check` e `npm run lint`.
2. Corrija os problemas apontados usando as próprias ferramentas (`npm run format`,
   `npm run lint -- --fix`) antes de editar à mão.

Um hook de pre-commit (**Husky** + **lint-staged**, configurado em `.husky/pre-commit` e
`.lintstagedrc.json`) roda `eslint --fix` e `prettier --write` nos arquivos em stage e bloqueia o
commit se restar algum erro. Não use `--no-verify` para contorná-lo.

As regras ficam nos arquivos de configuração de cada ferramenta na raiz do projeto
(`.prettierrc*`, `.prettierignore`, `eslint.config.*`). Siga-os como fonte da verdade e não
altere regras só para fazer um erro sumir.

## Convenções

- Idioma do conteúdo, da documentação e das mensagens de commit: **português (pt-BR)**.
- Mensagens de commit curtas e descritivas, com o verbo no presente
  (ex.: "Cria página ...", "Adiciona ...").
- Branch principal: `main`.
- Arquivos gerados ou de dependências (ex.: `node_modules`, `.next`) não são versionados; veja `.gitignore`.
