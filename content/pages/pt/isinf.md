---
title: isinf
summary: verificar se um valor é infinito
header: math.h
section: 3
seeAlso: [isnan, log, pow]
---

# @name

isinf - verificar se um valor é infinito

# @synopsis

## Arquivo de cabeçalho

```c
#include <math.h>
```

## Protótipo

```c
int isinf(double x);
```

# @description

Esta macro verifica se `x` é infinito, positivo ou negativo — resultado de contas que estouram, como dividir um número por zero em ponto flutuante.

# @return-value

Devolve um valor diferente de zero se `x` for infinito, e `0` caso contrário.

# @example

```c
#include <math.h>
#include <stdio.h>

int main(void)
{
    double r = 1.0 / 0.0;
    printf("%s\n", isinf(r) ? "infinito" : "finito");
}
```

# @notes

Ao compilar à mão com `gcc`, ligue a biblioteca matemática com `-lm`. Quem usa o `make` do
CS50 não precisa se preocupar com isso.
