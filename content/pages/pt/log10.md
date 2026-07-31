---
title: log10
summary: calcular o logaritmo de base 10 de um número
header: math.h
section: 3
seeAlso: [log, log2, exp]
---

# @name

log10 - calcular o logaritmo de base 10 de um número

# @synopsis

## Arquivo de cabeçalho

```c
#include <math.h>
```

## Protótipo

```c
double log10(double x);
```

# @description

Esta função calcula o logaritmo de `x` na base 10, ou seja, a que expoente é preciso elevar 10 para chegar em `x`. Serve, por exemplo, para descobrir quantos algarismos um número tem.

# @return-value

Devolve o logaritmo de base 10 de `x`. Se `x` for `0`, devolve `-inf`; se for negativo, devolve `NaN`.

# @example

```c
#include <math.h>
#include <stdio.h>

int main(void)
{
    int algarismos = (int) log10(1234) + 1;
    printf("%i algarismos\n", algarismos);
}
```

# @notes

Ao compilar à mão com `gcc`, ligue a biblioteca matemática com `-lm`, como em
`gcc programa.c -lm`. Quem usa o `make` do CS50 não precisa se preocupar com isso.
