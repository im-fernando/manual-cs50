---
title: toascii
summary: reduzir um valor à faixa da tabela ASCII
header: ctype.h
section: 3
seeAlso: [isascii, tolower, toupper]
---

# @name

toascii - reduzir um valor à faixa da tabela ASCII

# @synopsis

## Arquivo de cabeçalho

```c
#include <ctype.h>
```

## Protótipo

```c
int toascii(int c);
```

# @description

Esta função descarta os bits que passam de sete, deixando apenas um valor entre `0` e `127`.

É uma extensão antiga e raramente necessária; costuma ser mais claro checar com [isascii](man:isascii) e tratar o caso à parte.

# @return-value

Devolve `c` reduzido à faixa de `0` a `127`.

# @example

```c
#include <ctype.h>
#include <stdio.h>

int main(void)
{
    printf("%i\n", toascii(200));
}
```
