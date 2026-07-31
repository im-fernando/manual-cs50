---
title: stpcpy
summary: copiar uma `string` e receber o fim da cópia
header: string.h
section: 3
seeAlso: [strcpy, strcat, strlen]
---

# @name

stpcpy - copiar uma `string` e receber o fim da cópia

# @synopsis

## Arquivo de cabeçalho

```c
#include <string.h>
```

## Protótipo

```c
string stpcpy(string destino, string origem);
```

# @description

Esta função copia `origem` para `destino` como [strcpy](man:strcpy), mas devolve o endereço do `\0` no fim da cópia, em vez do começo.

Isso evita recontar o comprimento a cada passo quando você monta um texto emendando várias partes.

# @return-value

Devolve um ponteiro para o `\0` que termina `destino`.

# @example

```c
#include <stdio.h>
#include <string.h>

int main(void)
{
    char frase[32];
    char *fim = stpcpy(frase, "ola, ");
    stpcpy(fim, "mundo");
    printf("%s\n", frase);
}
```
