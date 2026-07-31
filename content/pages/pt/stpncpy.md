---
title: stpncpy
summary: copiar no máximo alguns caracteres e receber o fim da cópia
header: string.h
section: 3
seeAlso: [strncpy, stpcpy, strlen]
---

# @name

stpncpy - copiar no máximo alguns caracteres e receber o fim da cópia

# @synopsis

## Arquivo de cabeçalho

```c
#include <string.h>
```

## Protótipo

```c
string stpncpy(string destino, string origem, size_t n);
```

# @description

Esta função copia no máximo `n` caracteres, como [strncpy](man:strncpy), mas devolve o endereço do fim da parte copiada em vez do começo de `destino`.

Vale a mesma ressalva de `strncpy`: se `origem` for longa demais, não sobra `\0` em `destino`.

# @return-value

Devolve um ponteiro para o `\0` de `destino`; se não houver espaço para ele, devolve `destino + n`.

# @example

```c
#include <stdio.h>
#include <string.h>

int main(void)
{
    char destino[8] = {0};
    stpncpy(destino, "abracadabra", 7);
    printf("%s\n", destino);
}
```
