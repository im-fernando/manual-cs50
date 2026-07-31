---
title: atan2
summary: calcular o ângulo de um ponto em relação à origem
header: math.h
section: 3
seeAlso: [sin, cos, tan]
---

# @name

atan2 - calcular o ângulo de um ponto em relação à origem

# @synopsis

## Arquivo de cabeçalho

```c
#include <math.h>
```

## Protótipo

```c
double atan2(double y, double x);
```

# @description

Esta função devolve o ângulo, em radianos, entre o eixo horizontal e o ponto `(x, y)`. Diferente do arco-tangente comum, ela usa os sinais dos dois argumentos para acertar o quadrante.

Repare na ordem: primeiro `y`, depois `x`.

# @return-value

Devolve o ângulo em radianos, entre `-π` e `π`.

# @example

```c
#include <math.h>
#include <stdio.h>

int main(void)
{
    double angulo = atan2(1, 1) * 180 / M_PI;
    printf("%.1f graus\n", angulo);
}
```

# @notes

Ao compilar à mão com `gcc`, ligue a biblioteca matemática com `-lm`, como em
`gcc programa.c -lm`. Quem usa o `make` do CS50 não precisa se preocupar com isso.
