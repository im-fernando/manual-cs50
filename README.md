<div align="center">

# Manual do CS50

**As páginas de manual do C que o CS50 usa, em português.**

[Ver o site](https://im-fernando.github.io/manual-cs50/) ·
[Como contribuir](#como-contribuir) ·
[Manual original](https://manual.cs50.io/)

[![Publicar no GitHub Pages](https://github.com/im-fernando/manual-cs50/actions/workflows/pages.yml/badge.svg)](https://github.com/im-fernando/manual-cs50/actions/workflows/pages.yml)
[![Código: MIT](https://img.shields.io/badge/c%C3%B3digo-MIT-blue)](LICENSE)
[![Conteúdo: CC BY-NC-SA 4.0](https://img.shields.io/badge/conte%C3%BAdo-CC%20BY--NC--SA%204.0-lightgrey)](LICENSE)

</div>

---

Quem faz CS50 passa o curso inteiro consultando o [manual.cs50.io](https://manual.cs50.io/)
para lembrar o que `malloc` devolve ou qual código do `printf` serve para um `long`. Só que
tudo lá está em inglês, e aprender ponteiro já é difícil o bastante sem o idioma no meio do
caminho.

Este projeto é a mesma ideia, em português: explicação curta e direta primeiro, jargão
depois, com exemplos que compilam.

```
strlen - calcular o comprimento de uma string

DESCRIÇÃO
Esta função conta quantos caracteres existem em s, sem contar
o \0 que marca o fim da string.
```

## O que já tem

- **353 páginas** de manual escritas em português, em 13 cabeçalhos. Seis já estão
  **completos** — `stdio.h`, `string.h`, `strings.h`, `ctype.h`, `assert.h` e `cs50.h`
  trazem todas as funções que o manual original lista. Os demais (`stdlib.h`, `math.h`,
  `time.h`, `unistd.h`, `dirent.h`, `sys/stat.h`, `signal.h`) cobrem o que aparece nos
  problem sets.
- **Busca instantânea** e o mesmo filtro de "usadas com frequência no CS50".
- **Dois níveis de detalhe** por seção, como o "less/more comfortable" do original.
- **Tema claro e escuro**, seguindo o sistema.
- **Site estático puro**: sem framework, sem rastreio, sem dependência externa em tempo de
  execução. São ~10 KB de CSS e ~4 KB de JavaScript.
- **Pronto para outros idiomas**: interface e conteúdo separados, com fallback e relatório
  de cobertura.

## Como rodar

```sh
git clone https://github.com/im-fernando/manual-cs50.git
cd manual-cs50
npm install
npm run dev
```

Pronto: <http://localhost:8000/pt/>.

| Comando | O que faz |
| --- | --- |
| `npm run build` | gera o site em `site/` |
| `npm run dev` | gera e sobe um servidor local |
| `npm run serve` | só sobe o servidor, sem gerar |

Cada `npm run build` termina informando a cobertura da tradução de cada idioma.

## Como contribuir

Toda ajuda cabe: corrigir um erro de português, melhorar uma explicação confusa, escrever
uma página que falta ou traduzir a interface para outro idioma. Abra uma issue contando o
que pretende fazer, ou já mande o pull request.

### Escrever uma página

Cada página é um Markdown em `content/pages/pt/`:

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

Depois é só acrescentar a função em `content/index.json`, sob o cabeçalho dela.

Recursos que valem conhecer:

- **`# @nome-da-seção`** vira o título traduzido do arquivo de idioma (`section.name` →
  NOME). A âncora (`#name`) é a mesma em todos os idiomas, então link entre traduções
  continua valendo.
- **`[texto](man:printf)`** liga para outra página do manual (`man:2/time` para outra
  seção). O idioma entra na URL sozinho.
- **`[char *](tip:Pense nisso como uma string.)`** cria o balãozinho de ajuda.
- **`seeAlso`** no front matter gera a seção VEJA TAMBÉM.
- **Dois níveis de detalhe**, quando a explicação simples não conta a história toda:

  ```markdown
  ::: simples
  Explicação curta, para quem está começando.
  :::
  ::: completo
  Detalhes de quem já está confortável com C.
  :::
  ```

- Blocos ```` ```c ```` ganham realce de sintaxe na hora do build.

### Traduzir para outro idioma

1. Copie `i18n/pt.json` para `i18n/<idioma>.json` e traduza os valores (as chaves ficam
   como estão; `{query}` e `{link}` são marcadores substituídos em tempo de execução).
2. Crie `content/pages/<idioma>/` e vá traduzindo as páginas — não precisa ser tudo de uma
   vez.
3. Acrescente o código do idioma em `locales`, no `site.config.json`.

Página que ainda não existir no idioma novo cai no idioma de fallback com um aviso. Com
dois ou mais idiomas publicados, um seletor aparece na barra superior e quem chega em `/` é
encaminhado para o idioma do navegador.

## Estrutura

```
site.config.json          idiomas publicados, idioma padrão, base path
i18n/<idioma>.json        textos da interface
content/index.json        índice: quais funções existem e sob qual cabeçalho
content/pages/<idioma>/   uma página de manual por arquivo .md
src/assets/               CSS, JavaScript e favicon
build.mjs                 gerador
```

O deploy é automático: todo push em `main` dispara o workflow que gera o site e publica no
GitHub Pages.

## Licenças e créditos

Código sob [MIT](LICENSE); conteúdo sob
[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.pt-br).

Projeto independente, sem vínculo com a Universidade Harvard nem com o CS50. A organização
e a apresentação se inspiram no [manual.cs50.io](https://manual.cs50.io/); os textos em
português foram escritos para este projeto. "CS50" é marca da Universidade Harvard, citada
aqui apenas para identificar o curso a que o material se refere.
