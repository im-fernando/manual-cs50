---
title: mempcpy
summary: copiar bytes e receber o fim da cópia
header: string.h
section: 3
seeAlso: [memcpy, stpcpy, wmempcpy]
---

# @name

mempcpy - copiar bytes e receber o fim da cópia

# @synopsis

## Arquivo de cabeçalho

```c
#include <string.h>
```

## Protótipo

```c
void *mempcpy(void *destino, const void *origem, size_t n);
```

# @description

Esta função copia `n` bytes como [memcpy](man:memcpy), mas devolve o endereço logo após o último byte copiado, em vez do começo de `destino`. Isso evita recalcular a posição ao emendar vários blocos em sequência.

Esta função é uma extensão do GNU: não faz parte do C padrão e pode não existir em outros sistemas.

# @return-value

Devolve `destino + n`.

# @example

```c
#include <stdio.h>
#include <string.h>

int main(void)
{
    char buffer[16];
    char *fim = mempcpy(buffer, "ola", 3);
    mempcpy(fim, "!\0", 2);
    printf("%s\n", buffer);
}
```
