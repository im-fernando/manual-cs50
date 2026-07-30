---
title: log2
summary: calcular o logaritmo de base 2 de um número
header: math.h
section: 3
seeAlso: [pow, sqrt]
---

# @name

log2 - calcular o logaritmo de base 2 de um número

# @synopsis

## Arquivo de cabeçalho

```c
#include <math.h>
```

## Protótipo

```c
double log2(double x);
```

# @description

Esta função calcula o logaritmo de `x` na base 2, ou seja, a que expoente é preciso elevar 2 para chegar em `x`. É o logaritmo que aparece o tempo todo ao analisar buscas binárias e algoritmos de ordenação.

# @return-value

Devolve o logaritmo de base 2 de `x` como um `double`. Se `x` for `0`, devolve `-inf`; se for negativo, devolve `NaN`.

# @example

```c
#include <math.h>
#include <stdio.h>

int main(void)
{
    printf("%.0f passos\n", log2(1024));
}
```

# @notes

Ao compilar à mão com `gcc`, lembre-se de ligar a biblioteca matemática com `-lm`, como
em `gcc programa.c -lm`. Quem usa `make` do CS50 não precisa se preocupar: isso já vem
configurado.
