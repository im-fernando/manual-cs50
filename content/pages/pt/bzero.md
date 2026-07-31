---
title: bzero
summary: zerar uma área da memória (obsoleta)
header: strings.h
section: 3
seeAlso: [memset, explicit_bzero, bcopy]
---

# @name

bzero - zerar uma área da memória (obsoleta)

# @synopsis

## Arquivo de cabeçalho

```c
#include <strings.h>
```

## Protótipo

```c
void bzero(void *area, size_t n);
```

# @description

Esta função escreve zeros nos `n` primeiros bytes de `area`. É obsoleta: use `memset(area, 0, n)`, de [memset](man:memset).

# @return-value

Não devolve nada.

# @example

```c
#include <stdio.h>
#include <strings.h>

int main(void)
{
    char buffer[16];
    bzero(buffer, sizeof(buffer));
    printf("%s\n", buffer);
}
```
