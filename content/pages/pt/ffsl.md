---
title: ffsl
summary: achar o primeiro bit ligado de um `long`
header: strings.h
section: 3
seeAlso: [ffs, ffsll]
---

# @name

ffsl - achar o primeiro bit ligado de um `long`

# @synopsis

## Arquivo de cabeçalho

```c
#include <strings.h>
```

## Protótipo

```c
int ffsl(long valor);
```

# @description

Esta função funciona como [ffs](man:ffs), mas recebe um `long`.

# @return-value

Devolve a posição do primeiro bit ligado, contando a partir de `1`, ou `0` se `valor` for zero.

# @example

```c
#include <stdio.h>
#include <strings.h>

int main(void)
{
    printf("%i\n", ffsl(1024L));
}
```
