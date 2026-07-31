---
title: cos
summary: calcular o cosseno de um ângulo
header: math.h
section: 3
seeAlso: [sin, tan, atan2]
---

# @name

cos - calcular o cosseno de um ângulo

# @synopsis

## Arquivo de cabeçalho

```c
#include <math.h>
```

## Protótipo

```c
double cos(double x);
```

# @description

Esta função calcula o cosseno de `x`, com `x` em radianos.

# @return-value

Devolve o cosseno de `x`, um valor entre `-1` e `1`.

# @example

```c
#include <math.h>
#include <stdio.h>

int main(void)
{
    printf("%.4f\n", cos(0));
}
```

# @notes

Ao compilar à mão com `gcc`, ligue a biblioteca matemática com `-lm`, como em
`gcc programa.c -lm`. Quem usa o `make` do CS50 não precisa se preocupar com isso.
