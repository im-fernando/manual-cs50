---
title: abs
summary: calcular o valor absoluto de um `int`
header: stdlib.h
section: 3
seeAlso: [labs, fabs]
---

# @name

abs - calcular o valor absoluto de um `int`

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdlib.h>
```

## Protótipo

```c
int abs(int n);
```

# @description

Esta função devolve o valor absoluto de `n`, isto é, o número sem o sinal. Para números com casas decimais, use [fabs](man:fabs); para `long`, use [labs](man:labs).

# @return-value

Devolve o valor absoluto de `n`.

# @example

```c
#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    printf("%i\n", abs(-42));
}
```
