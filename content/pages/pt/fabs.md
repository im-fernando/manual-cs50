---
title: fabs
summary: calcular o valor absoluto de um número real
header: math.h
section: 3
seeAlso: [round, floor, ceil]
---

# @name

fabs - calcular o valor absoluto de um número real

# @synopsis

## Arquivo de cabeçalho

```c
#include <math.h>
```

## Protótipo

```c
double fabs(double x);
```

# @description

Esta função devolve o valor absoluto (o módulo) de `x`, isto é, o número sem o sinal. Para números inteiros, existe `abs`, de `stdlib.h`.

# @return-value

Devolve o valor absoluto de `x` como um `double`.

# @example

```c
#include <math.h>
#include <stdio.h>

int main(void)
{
    double diferenca = fabs(3.0 - 7.5);
    printf("%.1f\n", diferenca);
}
```

# @notes

Ao compilar à mão com `gcc`, lembre-se de ligar a biblioteca matemática com `-lm`, como
em `gcc programa.c -lm`. Quem usa `make` do CS50 não precisa se preocupar: isso já vem
configurado.
