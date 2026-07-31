---
title: rint
summary: arredondar um número conforme o modo de arredondamento atual
header: math.h
section: 3
seeAlso: [round, lround, trunc, floor]
---

# @name

rint - arredondar um número conforme o modo de arredondamento atual

# @synopsis

## Arquivo de cabeçalho

```c
#include <math.h>
```

## Protótipo

```c
double rint(double x);
```

# @description

Esta função arredonda `x` para um inteiro seguindo o modo de arredondamento configurado no processador, que por padrão é "para o par mais próximo": `rint(2.5)` dá `2.0` e `rint(3.5)` dá `4.0`.

Se você espera o arredondamento da escola, com o meio sempre subindo, use [round](man:round).

# @return-value

Devolve o valor arredondado, ainda como um `double`.

# @example

```c
#include <math.h>
#include <stdio.h>

int main(void)
{
    printf("%.0f %.0f\n", rint(2.5), rint(3.5));
}
```

# @notes

Ao compilar à mão com `gcc`, ligue a biblioteca matemática com `-lm`. Quem usa o `make` do
CS50 não precisa se preocupar com isso.
