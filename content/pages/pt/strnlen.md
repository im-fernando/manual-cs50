---
title: strnlen
summary: medir uma `string` sem passar de um limite
header: string.h
section: 3
seeAlso: [strlen, strndup]
---

# @name

strnlen - medir uma `string` sem passar de um limite

# @synopsis

## Arquivo de cabeçalho

```c
#include <string.h>
```

## Protótipo

```c
size_t strnlen(string s, size_t limite);
```

# @description

Esta função conta os caracteres de `s` como [strlen](man:strlen), mas nunca examina mais que `limite` bytes.

Use-a quando o texto vier de fora e você não tiver certeza de que existe um `\0` ali: assim, uma sequência sem terminador não faz o programa sair lendo memória alheia.

# @return-value

Devolve o comprimento de `s`, ou `limite` se não houver `\0` dentro desse trecho.

# @example

```c
#include <stdio.h>
#include <string.h>

int main(void)
{
    char bruto[4] = {'a', 'b', 'c', 'd'};
    printf("%lu\n", strnlen(bruto, sizeof(bruto)));
}
```
