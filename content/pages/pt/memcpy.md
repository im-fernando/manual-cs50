---
title: memcpy
summary: copiar bytes de um lugar para outro
header: string.h
section: 3
seeAlso: [memset, strcpy, malloc]
---

# @name

memcpy - copiar bytes de um lugar para outro

# @synopsis

## Arquivo de cabeçalho

```c
#include <string.h>
```

## Protótipo

```c
void *memcpy(void *destino, const void *origem, size_t n);
```

# @description

Esta função copia `n` bytes de `origem` para `destino`. Diferente de [strcpy](man:strcpy), ela não se importa com o `\0`: copia exatamente a quantidade de bytes pedida, seja qual for o conteúdo.

As duas áreas de memória não podem se sobrepor.

# @return-value

Devolve `destino`.

# @example

```c
#include <stdio.h>
#include <string.h>

int main(void)
{
    int origem[] = {1, 2, 3, 4};
    int destino[4];
    memcpy(destino, origem, sizeof(origem));
    printf("%i\n", destino[3]);
}
```
