---
title: sqrt
summary: calcular a raiz quadrada de um número
header: math.h
section: 3
seeAlso: [pow, log2, fabs]
---

# @name

sqrt - calcular a raiz quadrada de um número

# @synopsis

## Arquivo de cabeçalho

```c
#include <math.h>
```

## Protótipo

```c
double sqrt(double x);
```

# @description

Esta função calcula a raiz quadrada de `x`.

# @return-value

Devolve a raiz quadrada de `x` como um `double`. Se `x` for negativo, devolve `NaN` (não é um número).

# @example

```c
#include <math.h>
#include <stdio.h>

int main(void)
{
    printf("%.4f\n", sqrt(2));
}
```

# @notes

Ao compilar à mão com `gcc`, lembre-se de ligar a biblioteca matemática com `-lm`, como
em `gcc programa.c -lm`. Quem usa `make` do CS50 não precisa se preocupar: isso já vem
configurado.
