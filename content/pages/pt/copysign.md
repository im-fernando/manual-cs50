---
title: copysign
summary: copiar o sinal de um número para outro
header: math.h
section: 3
seeAlso: [fabs, isnan]
---

# @name

copysign - copiar o sinal de um número para outro

# @synopsis

## Arquivo de cabeçalho

```c
#include <math.h>
```

## Protótipo

```c
double copysign(double x, double y);
```

# @description

Esta função devolve o valor absoluto de `x` com o sinal de `y`. Serve para forçar um número a ser positivo ou negativo sem escrever um `if`.

# @return-value

Devolve `x` com o sinal de `y`.

# @example

```c
#include <math.h>
#include <stdio.h>

int main(void)
{
    printf("%.1f %.1f\n", copysign(3, -1), copysign(-3, 1));
}
```

# @notes

Ao compilar à mão com `gcc`, ligue a biblioteca matemática com `-lm`. Quem usa o `make` do
CS50 não precisa se preocupar com isso.
