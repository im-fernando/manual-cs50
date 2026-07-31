---
title: lround
summary: arredondar um número e já obter um inteiro
header: math.h
section: 3
seeAlso: [round, rint, trunc]
---

# @name

lround - arredondar um número e já obter um inteiro

# @synopsis

## Arquivo de cabeçalho

```c
#include <math.h>
```

## Protótipo

```c
long lround(double x);
```

# @description

Esta função arredonda `x` para o inteiro mais próximo, com o desempate indo para longe do zero, e devolve o resultado já como `long` — poupando o cast que [round](man:round) exige.

# @return-value

Devolve o valor arredondado como um `long`. Se o resultado não couber em um `long`, o comportamento é indefinido.

# @example

```c
#include <math.h>
#include <stdio.h>

int main(void)
{
    printf("%li\n", lround(2.5));
}
```

# @notes

Ao compilar à mão com `gcc`, ligue a biblioteca matemática com `-lm`. Quem usa o `make` do
CS50 não precisa se preocupar com isso.
