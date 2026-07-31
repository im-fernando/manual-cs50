---
title: ldiv
summary: dividir dois `long` obtendo quociente e resto de uma vez
header: stdlib.h
section: 3
seeAlso: [div, lldiv, labs]
---

# @name

ldiv - dividir dois `long` obtendo quociente e resto de uma vez

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdlib.h>
```

## Protótipo

```c
ldiv_t ldiv(long numerador, long denominador);
```

# @description

Esta função funciona como [div](man:div), mas com números do tipo `long`. O resultado vem em uma estrutura com os campos `quot` (quociente) e `rem` (resto).

# @return-value

Devolve uma estrutura `ldiv_t` com os campos `quot` e `rem`.

# @example

```c
#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    ldiv_t r = ldiv(1000000L, 7L);
    printf("%li resto %li\n", r.quot, r.rem);
}
```
