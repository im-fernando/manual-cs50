---
title: div
summary: dividir dois inteiros obtendo quociente e resto de uma vez
header: stdlib.h
section: 3
seeAlso: [abs, labs]
---

# @name

div - dividir dois inteiros obtendo quociente e resto de uma vez

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdlib.h>
```

## Protótipo

```c
div_t div(int numerador, int denominador);
```

# @description

Esta função faz a divisão de `numerador` por `denominador` e devolve, na mesma estrutura, o quociente (`quot`) e o resto (`rem`).

É o mesmo que usar `/` e `%` separadamente, com a vantagem de o processador fazer as duas contas de uma vez só.

# @return-value

Devolve uma estrutura `div_t` com os campos `quot` e `rem`.

# @example

```c
#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    div_t r = div(17, 5);
    printf("%i resto %i\n", r.quot, r.rem);
}
```
