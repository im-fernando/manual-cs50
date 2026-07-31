---
title: fmod
summary: calcular o resto da divisão entre dois números reais
header: math.h
section: 3
seeAlso: [trunc, round, floor]
---

# @name

fmod - calcular o resto da divisão entre dois números reais

# @synopsis

## Arquivo de cabeçalho

```c
#include <math.h>
```

## Protótipo

```c
double fmod(double x, double y);
```

# @description

Esta função devolve o resto da divisão de `x` por `y`. É o equivalente do operador `%` para números com casas decimais, já que em C o `%` só funciona com inteiros.

# @return-value

Devolve o resto da divisão, com o mesmo sinal de `x`. Se `y` for `0`, devolve `NaN`.

# @example

```c
#include <math.h>
#include <stdio.h>

int main(void)
{
    printf("%.2f\n", fmod(7.5, 2));
}
```

# @notes

Ao compilar à mão com `gcc`, ligue a biblioteca matemática com `-lm`, como em
`gcc programa.c -lm`. Quem usa o `make` do CS50 não precisa se preocupar com isso.
