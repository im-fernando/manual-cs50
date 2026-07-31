---
title: modf
summary: separar a parte inteira da parte decimal de um número
header: math.h
section: 3
seeAlso: [trunc, floor, fmod]
---

# @name

modf - separar a parte inteira da parte decimal de um número

# @synopsis

## Arquivo de cabeçalho

```c
#include <math.h>
```

## Protótipo

```c
double modf(double x, double *parteInteira);
```

# @description

Esta função divide `x` em duas partes: guarda a parte inteira no endereço apontado por `parteInteira` e devolve a parte decimal. As duas mantêm o sinal de `x`.

# @return-value

Devolve a parte decimal de `x`.

# @example

```c
#include <math.h>
#include <stdio.h>

int main(void)
{
    double inteira;
    double decimal = modf(3.75, &inteira);
    printf("%.0f e %.2f\n", inteira, decimal);
}
```

# @notes

Ao compilar à mão com `gcc`, ligue a biblioteca matemática com `-lm`. Quem usa o `make` do
CS50 não precisa se preocupar com isso.
