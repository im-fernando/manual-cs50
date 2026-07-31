---
title: ffsll
summary: achar o primeiro bit ligado de um `long long`
header: strings.h
section: 3
seeAlso: [ffs, ffsl]
---

# @name

ffsll - achar o primeiro bit ligado de um `long long`

# @synopsis

## Arquivo de cabeçalho

```c
#include <strings.h>
```

## Protótipo

```c
int ffsll(long long valor);
```

# @description

Esta função funciona como [ffs](man:ffs), mas recebe um `long long`.

# @return-value

Devolve a posição do primeiro bit ligado, contando a partir de `1`, ou `0` se `valor` for zero.

# @example

```c
#include <stdio.h>
#include <strings.h>

int main(void)
{
    printf("%i\n", ffsll(1LL << 40));
}
```
