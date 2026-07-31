---
title: labs
summary: calcular o valor absoluto de um `long`
header: stdlib.h
section: 3
seeAlso: [abs, fabs]
---

# @name

labs - calcular o valor absoluto de um `long`

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdlib.h>
```

## Protótipo

```c
long labs(long n);
```

# @description

Esta função funciona como [abs](man:abs), mas para números do tipo `long`.

# @return-value

Devolve o valor absoluto de `n`.

# @example

```c
#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    printf("%li\n", labs(-4003600000000014));
}
```
