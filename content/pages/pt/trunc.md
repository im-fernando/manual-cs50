---
title: trunc
summary: descartar as casas decimais de um número
header: math.h
section: 3
seeAlso: [round, floor, ceil, fmod]
---

# @name

trunc - descartar as casas decimais de um número

# @synopsis

## Arquivo de cabeçalho

```c
#include <math.h>
```

## Protótipo

```c
double trunc(double x);
```

# @description

Esta função joga fora a parte decimal de `x`, sem arredondar, sempre puxando o valor na direção do zero: `trunc(2.9)` é `2.0` e `trunc(-2.9)` é `-2.0`.

É o que também acontece ao converter um `double` para `int` com um cast; a diferença é que aqui o resultado continua sendo um `double`.

# @return-value

Devolve `x` sem a parte decimal.

# @example

```c
#include <math.h>
#include <stdio.h>

int main(void)
{
    printf("%.1f %.1f\n", trunc(2.9), trunc(-2.9));
}
```

# @notes

Ao compilar à mão com `gcc`, ligue a biblioteca matemática com `-lm`, como em
`gcc programa.c -lm`. Quem usa o `make` do CS50 não precisa se preocupar com isso.
