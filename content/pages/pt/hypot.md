---
title: hypot
summary: calcular a hipotenusa de um triângulo retângulo
header: math.h
section: 3
seeAlso: [sqrt, pow, atan2]
---

# @name

hypot - calcular a hipotenusa de um triângulo retângulo

# @synopsis

## Arquivo de cabeçalho

```c
#include <math.h>
```

## Protótipo

```c
double hypot(double x, double y);
```

# @description

Esta função calcula a raiz quadrada de `x² + y²`, ou seja, a hipotenusa de um triângulo retângulo de catetos `x` e `y`. Também é a distância do ponto `(x, y)` até a origem.

Ela faz a conta com mais cuidado que `sqrt(x * x + y * y)`, evitando estouro quando os valores são muito grandes.

# @return-value

Devolve o comprimento da hipotenusa.

# @example

```c
#include <math.h>
#include <stdio.h>

int main(void)
{
    printf("%.1f\n", hypot(3, 4));
}
```

# @notes

Ao compilar à mão com `gcc`, ligue a biblioteca matemática com `-lm`, como em
`gcc programa.c -lm`. Quem usa o `make` do CS50 não precisa se preocupar com isso.
