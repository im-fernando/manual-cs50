---
title: pow
summary: elevar um número a uma potência
header: math.h
section: 3
seeAlso: [sqrt, log2]
---

# @name

pow - elevar um número a uma potência

# @synopsis

## Arquivo de cabeçalho

```c
#include <math.h>
```

## Protótipo

```c
double pow(double base, double expoente);
```

# @description

Esta função calcula `base` elevado a `expoente`. Em C não existe um operador de potência, então é esta função que faz esse papel.

# @return-value

Devolve o resultado da potência como um `double`.

# @example

```c
#include <math.h>
#include <stdio.h>

int main(void)
{
    printf("2^10 = %.0f\n", pow(2, 10));
}
```

# @notes

Ao compilar à mão com `gcc`, lembre-se de ligar a biblioteca matemática com `-lm`, como
em `gcc programa.c -lm`. Quem usa `make` do CS50 não precisa se preocupar: isso já vem
configurado.
