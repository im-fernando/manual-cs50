---
title: fmax
summary: descobrir o maior entre dois números
header: math.h
section: 3
seeAlso: [fmin, fabs]
---

# @name

fmax - descobrir o maior entre dois números

# @synopsis

## Arquivo de cabeçalho

```c
#include <math.h>
```

## Protótipo

```c
double fmax(double x, double y);
```

# @description

Esta função compara `x` e `y` e devolve o maior dos dois.

# @return-value

Devolve o maior valor entre `x` e `y` como um `double`.

# @example

```c
#include <math.h>
#include <stdio.h>

int main(void)
{
    printf("%.1f\n", fmax(3.5, 7.25));
}
```

# @notes

Ao compilar à mão com `gcc`, lembre-se de ligar a biblioteca matemática com `-lm`, como
em `gcc programa.c -lm`. Quem usa `make` do CS50 não precisa se preocupar: isso já vem
configurado.
