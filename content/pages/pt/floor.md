---
title: floor
summary: arredondar um número para baixo
header: math.h
section: 3
seeAlso: [ceil, round, fabs]
---

# @name

floor - arredondar um número para baixo

# @synopsis

## Arquivo de cabeçalho

```c
#include <math.h>
```

## Protótipo

```c
double floor(double x);
```

# @description

Esta função calcula o piso de `x`, isto é, o maior número inteiro que é menor ou igual a `x`. Na prática, ela arredonda para baixo: `floor(2.9)` é `2.0` e `floor(-2.1)` é `-3.0`.

# @return-value

Devolve o piso de `x` como um `double`.

# @example

```c
#include <math.h>
#include <stdio.h>

int main(void)
{
    printf("%.0f\n", floor(2.9));
}
```

# @notes

Ao compilar à mão com `gcc`, lembre-se de ligar a biblioteca matemática com `-lm`, como
em `gcc programa.c -lm`. Quem usa `make` do CS50 não precisa se preocupar: isso já vem
configurado.
