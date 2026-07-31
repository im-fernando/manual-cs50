---
title: isnan
summary: verificar se um valor não é um número
header: math.h
section: 3
seeAlso: [isinf, sqrt, log]
---

# @name

isnan - verificar se um valor não é um número

# @synopsis

## Arquivo de cabeçalho

```c
#include <math.h>
```

## Protótipo

```c
int isnan(double x);
```

# @description

Esta macro verifica se `x` é `NaN` ("not a number"), o valor especial que aparece em contas sem resposta, como a raiz quadrada de um número negativo.

Ela existe porque `NaN` é o único valor que não é igual nem a si mesmo: testar `x == x` não funciona como se espera, mas esta macro sim.

# @return-value

Devolve um valor diferente de zero se `x` for `NaN`, e `0` caso contrário.

# @example

```c
#include <math.h>
#include <stdio.h>

int main(void)
{
    double r = sqrt(-1);
    printf("%s\n", isnan(r) ? "nao e um numero" : "e um numero");
}
```

# @notes

Ao compilar à mão com `gcc`, ligue a biblioteca matemática com `-lm`. Quem usa o `make` do
CS50 não precisa se preocupar com isso.
