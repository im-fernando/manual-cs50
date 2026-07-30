---
title: fmin
summary: descobrir o menor entre dois números
header: math.h
section: 3
seeAlso: [fmax, fabs]
---

# @name

fmin - descobrir o menor entre dois números

# @synopsis

## Arquivo de cabeçalho

```c
#include <math.h>
```

## Protótipo

```c
double fmin(double x, double y);
```

# @description

Esta função compara `x` e `y` e devolve o menor dos dois.

# @return-value

Devolve o menor valor entre `x` e `y` como um `double`.

# @example

```c
#include <math.h>
#include <stdio.h>

int main(void)
{
    printf("%.1f\n", fmin(3.5, 7.25));
}
```

# @notes

Ao compilar à mão com `gcc`, lembre-se de ligar a biblioteca matemática com `-lm`, como
em `gcc programa.c -lm`. Quem usa `make` do CS50 não precisa se preocupar: isso já vem
configurado.
