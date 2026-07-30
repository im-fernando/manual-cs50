# Manual do CS50

Tradução para o português das páginas de manual usadas no CS50 — biblioteca padrão de C,
biblioteca C POSIX e CS50 Library — no mesmo formato e com o mesmo visual do
[manual.cs50.io](https://manual.cs50.io/).

O site é estático: um script Node lê o conteúdo em Markdown e gera HTML puro, sem
JavaScript de framework. A estrutura é multi-idioma desde o começo; por ora só o português
está publicado.

## Como rodar

```sh
npm install
npm run dev      # gera o site e sobe em http://localhost:8000/pt/
```

Outros comandos:

```sh
npm run build    # gera apenas, em site/
npm run serve    # serve o que já foi gerado
```

Para publicar, jogue a pasta `site/` em qualquer hospedagem estática (GitHub Pages,
Vercel, Netlify, Cloudflare Pages). Se o site ficar em um subcaminho, ajuste `basePath` em
`site.config.json`.

## Estrutura

```
site.config.json          idiomas publicados, idioma padrão, base path
i18n/<idioma>.json        textos da interface (menu, busca, títulos de seção…)
content/index.json        índice: quais funções existem e sob qual cabeçalho
content/pages/<idioma>/   uma página de manual por arquivo .md
src/assets/               CSS, JavaScript e favicon
build.mjs                 gerador
site/                     resultado (não versionado)
```

## Como escrever uma página

Cada página é um Markdown com front matter:

```markdown
---
title: strlen
summary: calcular o comprimento de uma `string`
header: string.h
section: 3
seeAlso: [strcmp, strcpy]
---

# @name

strlen - calcular o comprimento de uma `string`

# @description

Esta função conta quantos caracteres existem em `s`…
```

Detalhes que valem conhecer:

- **`# @nome-da-seção`** vira o título traduzido correspondente do arquivo de idioma
  (`section.name` → `NOME`, `section.description` → `DESCRIÇÃO`…). A âncora do link
  (`#name`) é a mesma em todos os idiomas, então links entre traduções continuam valendo.
- **`[texto](man:printf)`** cria link para outra página do manual, na mesma seção;
  `man:2/time` aponta para outra seção. O idioma entra na URL sozinho.
- **`[char *](tip:Pense nisso como uma string.)`** cria aquele balãozinho de ajuda que o
  manual original usa.
- **`seeAlso`** no front matter gera a seção VEJA TAMBÉM; não precisa escrevê-la à mão.
- **Dois níveis de detalhe**, como o "less/more comfortable" do original:

  ```markdown
  ::: simples
  Explicação curta, para quem está começando.
  :::
  ::: completo
  Detalhes de quem já está confortável com C.
  :::
  ```

  Cada seção que tiver os dois níveis ganha seu próprio interruptor, como no manual
  original; a escolha vale para a página inteira e fica guardada no navegador.
- Blocos de código marcados com ```` ```c ```` ganham realce de sintaxe no próprio build.

## Como acrescentar um idioma

1. Copie `i18n/pt.json` para `i18n/<idioma>.json` e traduza os valores (as chaves ficam
   como estão; `{query}`, `{link}` e afins são marcadores substituídos em tempo de
   execução).
2. Crie `content/pages/<idioma>/` e traduza os arquivos `.md`. Não precisa traduzir todos
   de uma vez.
3. Acrescente o código do idioma em `locales`, no `site.config.json`.

Páginas que ainda não existirem no novo idioma caem automaticamente para o idioma de
`fallbackLocale` e mostram um aviso de "ainda não traduzida". Ao rodar `npm run build`, o
script informa a cobertura de cada idioma. Com dois ou mais idiomas publicados, um seletor
aparece na barra superior, e quem chega em `/` é encaminhado para o idioma do navegador.

## Cobertura

66 páginas: as 46 marcadas como "usadas com frequência no CS50" no manual original, mais
funções vizinhas que costumam aparecer nos problem sets (`calloc`, `memcpy`, `memset`,
`fgets`, `getchar`, `putchar`, `puts`, `exit`, `assert`, `sleep`, `strchr`, `strcat`,
`strncmp`, `fabs`, `fmax`, `fmin`, `isprint`, `isxdigit`, `rand`, `srand`).

## Créditos e licença

Projeto independente, sem vínculo com a Universidade Harvard nem com o CS50. O manual
original é o [manual.cs50.io](https://manual.cs50.io/); os textos daqui foram escritos em
português especificamente para este projeto, e não são uma cópia traduzida do original.
Conteúdo sob [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.pt-br).
