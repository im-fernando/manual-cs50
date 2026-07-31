---
title: memccpy
summary: copiar bytes até encontrar determinado byte
header: string.h
section: 3
seeAlso: [memcpy, memchr, strncpy]
---

# @name

memccpy - copiar bytes até encontrar determinado byte

# @synopsis

## Arquivo de cabeçalho

```c
#include <string.h>
```

## Protótipo

```c
void *memccpy(void *destino, const void *origem, int c, size_t n);
```

# @description

Esta função copia bytes de `origem` para `destino` e para assim que copiar o byte `c` — ou quando já tiver copiado `n` bytes, o que vier primeiro.

É útil para copiar um trecho até um delimitador sem percorrer a área duas vezes.

# @return-value

Devolve um ponteiro para logo depois do `c` copiado em `destino`, ou `NULL` se `c` não apareceu nos `n` bytes.

# @example

```c
#include <stdio.h>
#include <string.h>

int main(void)
{
    char destino[16] = {0};
    memccpy(destino, "ola, mundo", ',', sizeof(destino));
    printf("%s\n", destino);
}
```
