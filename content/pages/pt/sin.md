---
title: sin
summary: calcular o seno de um ângulo
header: math.h
section: 3
seeAlso: [cos, tan, atan2]
---

# @name

sin - calcular o seno de um ângulo

# @synopsis

## Arquivo de cabeçalho

```c
#include <math.h>
```

## Protótipo

```c
double sin(double x);
```

# @description

Esta função calcula o seno de `x`, com `x` em radianos. Para converter graus em radianos, multiplique por `M_PI / 180`.

# @return-value

Devolve o seno de `x`, um valor entre `-1` e `1`.

# @example

```c
#include <math.h>
#include <stdio.h>

int main(void)
{
    double graus = 30;
    printf("%.4f\n", sin(graus * M_PI / 180));
}
```

# @notes

Ao compilar à mão com `gcc`, ligue a biblioteca matemática com `-lm`, como em
`gcc programa.c -lm`. Quem usa o `make` do CS50 não precisa se preocupar com isso.
