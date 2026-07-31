---
title: atoll
summary: converter uma `string` em um `long long`
header: stdlib.h
section: 3
seeAlso: [atoi, atol, strtoll]
---

# @name

atoll - converter uma `string` em um `long long`

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdlib.h>
```

## Protótipo

```c
long long atoll(string s);
```

# @description

Esta função funciona como [atoi](man:atoi), mas devolve um `long long`. Como as demais da família `ato*`, ela não avisa quando a `string` não é um número: para isso, use [strtoll](man:strtoll).

# @return-value

Devolve o número lido, ou `0` se `s` não começar com um número.

# @example

```c
#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    printf("%lli\n", atoll("9007199254740993"));
}
```
