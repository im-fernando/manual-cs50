---
title: ffs
summary: achar o primeiro bit ligado de um `int`
header: strings.h
section: 3
seeAlso: [ffsl, ffsll]
---

# @name

ffs - achar o primeiro bit ligado de um `int`

# @synopsis

## Arquivo de cabeçalho

```c
#include <strings.h>
```

## Protótipo

```c
int ffs(int valor);
```

# @description

Esta função devolve a posição do bit menos significativo que está ligado em `valor`, contando a partir de `1`. Serve para trabalhar com conjuntos de sinalizadores guardados em bits.

# @return-value

Devolve a posição do primeiro bit ligado, ou `0` se `valor` for zero.

# @example

```c
#include <stdio.h>
#include <strings.h>

int main(void)
{
    printf("%i\n", ffs(12));
}
```
