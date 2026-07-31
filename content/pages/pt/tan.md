---
title: tan
summary: calcular a tangente de um ângulo
header: math.h
section: 3
seeAlso: [sin, cos, atan2]
---

# @name

tan - calcular a tangente de um ângulo

# @synopsis

## Arquivo de cabeçalho

```c
#include <math.h>
```

## Protótipo

```c
double tan(double x);
```

# @description

Esta função calcula a tangente de `x`, com `x` em radianos.

# @return-value

Devolve a tangente de `x`. Perto de 90 graus o resultado cresce sem limite, e a função pode devolver um valor enorme ou infinito.

# @example

```c
#include <math.h>
#include <stdio.h>

int main(void)
{
    printf("%.4f\n", tan(45 * M_PI / 180));
}
```

# @notes

Ao compilar à mão com `gcc`, ligue a biblioteca matemática com `-lm`, como em
`gcc programa.c -lm`. Quem usa o `make` do CS50 não precisa se preocupar com isso.
