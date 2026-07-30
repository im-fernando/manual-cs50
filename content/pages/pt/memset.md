---
title: memset
summary: preencher uma área da memória com um mesmo byte
header: string.h
section: 3
seeAlso: [memcpy, malloc, calloc]
---

# @name

memset - preencher uma área da memória com um mesmo byte

# @synopsis

## Arquivo de cabeçalho

```c
#include <string.h>
```

## Protótipo

```c
void *memset(void *s, int c, size_t n);
```

# @description

Esta função escreve o byte `c` nos `n` primeiros bytes da área de memória apontada por `s`. É a forma mais comum de zerar um vetor ou um buffer recém-alocado.

# @return-value

Devolve `s`.

# @example

```c
#include <stdio.h>
#include <string.h>

int main(void)
{
    char buffer[16];
    memset(buffer, 0, sizeof(buffer));
    printf("%lu\n", strlen(buffer));
}
```
