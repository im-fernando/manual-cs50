---
title: strcat
summary: juntar uma `string` ao final de outra
header: string.h
section: 3
seeAlso: [strcpy, strlen, malloc]
---

# @name

strcat - juntar uma `string` ao final de outra

# @synopsis

## Arquivo de cabeçalho

```c
#include <string.h>
```

## Protótipo

```c
string strcat(string destino, string origem);
```

# @description

Esta função acrescenta os caracteres de `origem` ao final de `destino`, escrevendo por cima do `\0` que estava lá e colocando um novo `\0` no fim.

`destino` precisa ter espaço suficiente para o texto já existente, mais o de `origem`, mais o `\0`.

# @return-value

Devolve `destino`.

# @example

```c
#include <stdio.h>
#include <string.h>

int main(void)
{
    char frase[32] = "ola, ";
    strcat(frase, "mundo");
    printf("%s\n", frase);
}
```
