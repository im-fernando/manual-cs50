---
title: cbrt
summary: calcular a raiz cúbica de um número
header: math.h
section: 3
seeAlso: [sqrt, pow]
---

# @name

cbrt - calcular a raiz cúbica de um número

# @synopsis

## Arquivo de cabeçalho

```c
#include <math.h>
```

## Protótipo

```c
double cbrt(double x);
```

# @description

Esta função calcula a raiz cúbica de `x`. Diferente de [sqrt](man:sqrt), ela aceita números negativos, já que todo número real tem raiz cúbica.

# @return-value

Devolve a raiz cúbica de `x`.

# @example

```c
#include <math.h>
#include <stdio.h>

int main(void)
{
    printf("%.1f\n", cbrt(27));
}
```

# @notes

Ao compilar à mão com `gcc`, ligue a biblioteca matemática com `-lm`. Quem usa o `make` do
CS50 não precisa se preocupar com isso.
