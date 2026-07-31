---
title: exp
summary: calcular a exponencial de um número
header: math.h
section: 3
seeAlso: [log, log10, pow]
---

# @name

exp - calcular a exponencial de um número

# @synopsis

## Arquivo de cabeçalho

```c
#include <math.h>
```

## Protótipo

```c
double exp(double x);
```

# @description

Esta função calcula `e` elevado a `x`, onde `e` é o número de Euler, aproximadamente `2.71828`. É a operação inversa de [log](man:log).

# @return-value

Devolve `e` elevado a `x`.

# @example

```c
#include <math.h>
#include <stdio.h>

int main(void)
{
    printf("%.4f\n", exp(1));
}
```

# @notes

Ao compilar à mão com `gcc`, ligue a biblioteca matemática com `-lm`, como em
`gcc programa.c -lm`. Quem usa o `make` do CS50 não precisa se preocupar com isso.
