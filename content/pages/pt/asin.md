---
title: asin
summary: calcular o arco-seno de um número
header: math.h
section: 3
seeAlso: [acos, atan, sin]
---

# @name

asin - calcular o arco-seno de um número

# @synopsis

## Arquivo de cabeçalho

```c
#include <math.h>
```

## Protótipo

```c
double asin(double x);
```

# @description

Esta função faz o caminho inverso de [sin](man:sin): dado um valor entre `-1` e `1`, devolve o ângulo cujo seno é esse valor.

# @return-value

Devolve o ângulo em radianos, entre `-π/2` e `π/2`. Se `x` estiver fora do intervalo de `-1` a `1`, devolve `NaN`.

# @example

```c
#include <math.h>
#include <stdio.h>

int main(void)
{
    printf("%.1f graus\n", asin(0.5) * 180 / M_PI);
}
```

# @notes

Ao compilar à mão com `gcc`, ligue a biblioteca matemática com `-lm`. Quem usa o `make` do
CS50 não precisa se preocupar com isso.
