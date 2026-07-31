---
title: open_wmemstream
summary: escrever em um `FILE` de caracteres largos que cresce sozinho
header: stdio.h
section: 3
seeAlso: [open_memstream, fwprintf, fclose]
---

# @name

open_wmemstream - escrever em um `FILE` de caracteres largos que cresce sozinho

# @synopsis

## Arquivo de cabeçalho

```c
#include <wchar.h>
```

## Protótipo

```c
FILE *open_wmemstream(wchar_t **destino, size_t *tamanho);
```

# @description

Esta função é a versão de [open_memstream](man:open_memstream) para caracteres largos: cria um `FILE` cujo conteúdo vai para um bloco de memória que cresce conforme necessário.

Ao fechar com [fclose](man:fclose), `destino` aponta para o texto e `tamanho` traz o número de caracteres. Libere `destino` com [free](man:3/free).

Esta função é uma extensão do GNU: não faz parte do C padrão e pode não existir em outros sistemas.

# @return-value

Devolve o `FILE` criado, ou `NULL` em caso de erro.

# @example

```c
#include <locale.h>
#include <stdio.h>
#include <stdlib.h>
#include <wchar.h>

int main(void)
{
    setlocale(LC_ALL, "");
    wchar_t *texto;
    size_t tamanho;
    FILE *memoria = open_wmemstream(&texto, &tamanho);
    fwprintf(memoria, L"olá");
    fclose(memoria);
    wprintf(L"%ls (%lu)\n", texto, (unsigned long) tamanho);
    free(texto);
}
```
