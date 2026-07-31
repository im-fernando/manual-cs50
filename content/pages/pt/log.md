---
title: log
summary: calcular o logaritmo natural de um número
header: math.h
section: 3
seeAlso: [log2, log10, exp]
---

# @name

log - calcular o logaritmo natural de um número

# @synopsis

## Arquivo de cabeçalho

```c
#include <math.h>
```

## Protótipo

```c
double log(double x);
```

# @description

Esta função calcula o logaritmo de `x` na base `e`, o chamado logaritmo natural. Para outras bases, use [log2](man:log2) ou [log10](man:log10).

# @return-value

Devolve o logaritmo natural de `x`. Se `x` for `0`, devolve `-inf`; se for negativo, devolve `NaN`.

# @example

```c
#include <math.h>
#include <stdio.h>

int main(void)
{
    printf("%.4f\n", log(M_E));
}
```

# @notes

Ao compilar à mão com `gcc`, ligue a biblioteca matemática com `-lm`, como em
`gcc programa.c -lm`. Quem usa o `make` do CS50 não precisa se preocupar com isso.
