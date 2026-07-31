---
title: atan
summary: calcular o arco-tangente de um número
header: math.h
section: 3
seeAlso: [atan2, asin, acos, tan]
---

# @name

atan - calcular o arco-tangente de um número

# @synopsis

## Arquivo de cabeçalho

```c
#include <math.h>
```

## Protótipo

```c
double atan(double x);
```

# @description

Esta função devolve o ângulo cuja tangente é `x`. Quando você tem as duas coordenadas de um ponto, prefira [atan2](man:atan2), que acerta o quadrante.

# @return-value

Devolve o ângulo em radianos, entre `-π/2` e `π/2`.

# @example

```c
#include <math.h>
#include <stdio.h>

int main(void)
{
    printf("%.1f graus\n", atan(1) * 180 / M_PI);
}
```

# @notes

Ao compilar à mão com `gcc`, ligue a biblioteca matemática com `-lm`. Quem usa o `make` do
CS50 não precisa se preocupar com isso.
