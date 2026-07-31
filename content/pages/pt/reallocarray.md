---
title: reallocarray
summary: redimensionar memória para um vetor, sem risco de estouro na conta
header: stdlib.h
section: 3
seeAlso: [realloc, calloc, malloc]
---

# @name

reallocarray - redimensionar memória para um vetor, sem risco de estouro na conta

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdlib.h>
```

## Protótipo

```c
void *reallocarray(void *ponteiro, size_t quantidade, size_t tamanho);
```

# @description

Esta função faz o mesmo que [realloc](man:realloc) para `quantidade * tamanho` bytes, com uma proteção: se essa multiplicação estourar, ela falha em vez de reservar um bloco pequeno demais.

Esse estouro silencioso é uma causa clássica de falha de segurança, porque o programa segue escrevendo além do bloco.

Esta função é uma extensão do GNU: não faz parte do C padrão e pode não existir em outros sistemas.

# @return-value

Devolve um ponteiro para o bloco redimensionado, ou `NULL` em caso de erro ou estouro (o bloco original continua válido).

# @example

```c
#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    int *numeros = malloc(4 * sizeof(int));
    int *maior = reallocarray(numeros, 1000, sizeof(int));
    if (maior == NULL)
    {
        free(numeros);
        return 1;
    }
    free(maior);
}
```
