---
title: acos
summary: calcular o arco-cosseno de um número
header: math.h
section: 3
seeAlso: [asin, atan, cos]
---

# @name

acos - calcular o arco-cosseno de um número

# @synopsis

## Arquivo de cabeçalho

```c
#include <math.h>
```

## Protótipo

```c
double acos(double x);
```

# @description

Esta função faz o caminho inverso de [cos](man:cos): dado um valor entre `-1` e `1`, devolve o ângulo cujo cosseno é esse valor.

# @return-value

Devolve o ângulo em radianos, entre `0` e `π`. Se `x` estiver fora do intervalo de `-1` a `1`, devolve `NaN`.

# @example

```c
#include <math.h>
#include <stdio.h>

int main(void)
{
    printf("%.1f graus\n", acos(0) * 180 / M_PI);
}
```

# @notes

Ao compilar à mão com `gcc`, ligue a biblioteca matemática com `-lm`. Quem usa o `make` do
CS50 não precisa se preocupar com isso.
