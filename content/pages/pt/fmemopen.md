---
title: fmemopen
summary: tratar uma área da memória como se fosse um arquivo
header: stdio.h
section: 3
seeAlso: [open_memstream, fopen, tmpfile]
---

# @name

fmemopen - tratar uma área da memória como se fosse um arquivo

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
FILE *fmemopen(void *area, size_t tamanho, string modo);
```

# @description

Esta função cria um `FILE` que lê e escreve em uma área da memória, e não em disco.

É ótima para testar código que espera um arquivo: em vez de criar um arquivo de verdade, você entrega um texto que já está na memória.

Esta função é uma extensão do GNU: não faz parte do C padrão e pode não existir em outros sistemas.

# @return-value

Devolve o `FILE` criado, ou `NULL` em caso de erro.

# @example

```c
#include <stdio.h>
#include <string.h>

int main(void)
{
    char dados[] = "10 20 30";
    FILE *arquivo = fmemopen(dados, strlen(dados), "r");
    int a, b, c;
    fscanf(arquivo, "%i %i %i", &a, &b, &c);
    printf("%i\n", a + b + c);
    fclose(arquivo);
}
```
