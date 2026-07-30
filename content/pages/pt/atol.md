---
title: atol
summary: converter uma `string` em um `long`
header: stdlib.h
section: 3
seeAlso: [atoi, atof]
---

# @name

atol - converter uma `string` em um `long`

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdlib.h>
```

## Protótipo

```c
long atol(string s);
```

# @description

Esta função funciona como [atoi](man:atoi), mas devolve um `long`. Use-a quando o número puder ser grande demais para caber em um `int`.

# @return-value

Devolve o número lido como um `long`, ou `0` se `s` não começar com um número.

# @example

```c
#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    long n = atol("4003600000000014");
    printf("%li\n", n);
}
```
