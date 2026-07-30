---
title: round
summary: arredondar um número para o inteiro mais próximo
header: math.h
section: 3
seeAlso: [ceil, floor, fabs]
---

# @name

round - arredondar um número para o inteiro mais próximo

# @synopsis

## Arquivo de cabeçalho

```c
#include <math.h>
```

## Protótipo

```c
double round(double x);
```

# @description

Esta função arredonda `x` para o número inteiro mais próximo. Quando a parte decimal é exatamente `0.5`, o arredondamento é para longe do zero: `round(2.5)` é `3.0` e `round(-2.5)` é `-3.0`.

Use esta função em vez de simplesmente converter para `int`, porque a conversão joga fora as casas decimais em vez de arredondar.

# @return-value

Devolve o valor arredondado como um `double`.

# @example

```c
#include <math.h>
#include <stdio.h>

int main(void)
{
    double preco = 19.99;
    printf("%i\n", (int) round(preco));
}
```

# @notes

Ao compilar à mão com `gcc`, lembre-se de ligar a biblioteca matemática com `-lm`, como
em `gcc programa.c -lm`. Quem usa `make` do CS50 não precisa se preocupar: isso já vem
configurado.
