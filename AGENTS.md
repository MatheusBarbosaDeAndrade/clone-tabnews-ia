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
```

## Qualidade de código

O projeto usa **Prettier** (formatação) e **ESLint** (análise estática). Antes de concluir uma
alteração:

1. Rode a verificação de formatação e o lint pelos scripts de `package.json`. Os nomes dos
   scripts podem mudar, então confira lá em vez de presumir.
2. Corrija os problemas apontados usando as próprias ferramentas (ex.: o modo de correção
   automática de cada uma) antes de editar à mão.

As regras ficam nos arquivos de configuração de cada ferramenta na raiz do projeto
(`.prettierrc*`, `.prettierignore`, `eslint.config.*`). Siga-os como fonte da verdade e não
altere regras só para fazer um erro sumir.

## Convenções

- Idioma do conteúdo, da documentação e das mensagens de commit: **português (pt-BR)**.
- Mensagens de commit curtas e descritivas, com o verbo no presente
  (ex.: "Cria página ...", "Adiciona ...").
- Branch principal: `main`.
- Arquivos gerados ou de dependências (ex.: `node_modules`, `.next`) não são versionados; veja `.gitignore`.
