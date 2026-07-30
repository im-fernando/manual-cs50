---
title: ceil
summary: arredondar um número para cima
header: math.h
section: 3
seeAlso: [floor, round, sqrt]
---

# @name

ceil - arredondar um número para cima

# @synopsis

## Arquivo de cabeçalho

```c
#include <math.h>
```

## Protótipo

```c
double ceil(double x);
```

# @description

Esta função calcula o teto de `x`, isto é, o menor número inteiro que é maior ou igual a `x`. Na prática, ela arredonda para cima: `ceil(2.1)` é `3.0` e `ceil(-2.1)` é `-2.0`.

# @return-value

Devolve o teto de `x` como um `double`. Se quiser guardar o resultado em um `int`, converta com `(int) ceil(x)`.

# @example

```c
#include <math.h>
#include <stdio.h>

int main(void)
{
    int paginas = (int) ceil(17 / 5.0);
    printf("%i paginas\n", paginas);
}
```

# @notes

Ao compilar à mão com `gcc`, lembre-se de ligar a biblioteca matemática com `-lm`, como
em `gcc programa.c -lm`. Quem usa `make` do CS50 não precisa se preocupar: isso já vem
configurado.
