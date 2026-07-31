---
title: lldiv
summary: dividir dois `long long` obtendo quociente e resto de uma vez
header: stdlib.h
section: 3
seeAlso: [div, ldiv, llabs]
---

# @name

lldiv - dividir dois `long long` obtendo quociente e resto de uma vez

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdlib.h>
```

## Protótipo

```c
lldiv_t lldiv(long long numerador, long long denominador);
```

# @description

Esta função funciona como [div](man:div), mas com números do tipo `long long`.

# @return-value

Devolve uma estrutura `lldiv_t` com os campos `quot` e `rem`.

# @example

```c
#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    lldiv_t r = lldiv(9007199254740993LL, 3LL);
    printf("%lli resto %lli\n", r.quot, r.rem);
}
```
