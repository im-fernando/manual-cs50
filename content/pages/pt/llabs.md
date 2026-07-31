---
title: llabs
summary: calcular o valor absoluto de um `long long`
header: stdlib.h
section: 3
seeAlso: [abs, labs, fabs]
---

# @name

llabs - calcular o valor absoluto de um `long long`

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdlib.h>
```

## Protótipo

```c
long long llabs(long long n);
```

# @description

Esta função funciona como [abs](man:abs), mas para números do tipo `long long`.

# @return-value

Devolve o valor absoluto de `n`.

# @example

```c
#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    printf("%lli\n", llabs(-9007199254740993));
}
```
