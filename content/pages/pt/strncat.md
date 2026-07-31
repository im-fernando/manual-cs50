---
title: strncat
summary: juntar no máximo alguns caracteres ao final de uma `string`
header: string.h
section: 3
seeAlso: [strcat, strncpy, strlen]
---

# @name

strncat - juntar no máximo alguns caracteres ao final de uma `string`

# @synopsis

## Arquivo de cabeçalho

```c
#include <string.h>
```

## Protótipo

```c
string strncat(string destino, string origem, size_t n);
```

# @description

Esta função acrescenta no máximo `n` caracteres de `origem` ao final de `destino`, sempre terminando com `\0`.

O `n` limita quanto se lê de `origem`, não o tamanho total de `destino`: garanta que `destino` tenha espaço para o texto que já está lá, mais `n` caracteres, mais o `\0`.

# @return-value

Devolve `destino`.

# @example

```c
#include <stdio.h>
#include <string.h>

int main(void)
{
    char frase[16] = "ola, ";
    strncat(frase, "mundo inteiro", 5);
    printf("%s\n", frase);
}
```
