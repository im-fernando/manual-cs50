---
title: memcmp
summary: comparar bytes de duas áreas da memória
header: string.h
section: 3
seeAlso: [strcmp, memcpy, memset]
---

# @name

memcmp - comparar bytes de duas áreas da memória

# @synopsis

## Arquivo de cabeçalho

```c
#include <string.h>
```

## Protótipo

```c
int memcmp(const void *a, const void *b, size_t n);
```

# @description

Esta função compara os `n` primeiros bytes de `a` e `b`. Diferente de [strcmp](man:strcmp), ela não para no `\0`: compara exatamente a quantidade de bytes pedida, o que serve para dados binários.

# @return-value

Devolve `0` se os `n` bytes forem iguais, um número negativo se `a` vier antes de `b` e um número positivo se vier depois.

# @example

```c
#include <stdio.h>
#include <string.h>

int main(void)
{
    int a[] = {1, 2, 3};
    int b[] = {1, 2, 3};
    printf("%s\n", memcmp(a, b, sizeof(a)) == 0 ? "iguais" : "diferentes");
}
```
