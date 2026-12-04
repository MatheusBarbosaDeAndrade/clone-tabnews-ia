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
npm run format        # formata o código com o Prettier
npm run format:check  # verifica a formatação sem alterar arquivos
```

## Convenções

- Idioma do conteúdo, da documentação e das mensagens de commit: **português (pt-BR)**.
- Mensagens de commit curtas e descritivas, com o verbo no presente
  (ex.: "Cria página ...", "Adiciona ...").
- Branch principal: `main`.
- Arquivos gerados ou de dependências (ex.: `node_modules`, `.next`) não são versionados; veja `.gitignore`.
