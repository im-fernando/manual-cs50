---
title: strncmp
summary: comparar os primeiros caracteres de duas `string`s
header: string.h
section: 3
seeAlso: [strcmp, strcasecmp, strstr]
---

# @name

strncmp - comparar os primeiros caracteres de duas `string`s

# @synopsis

## Arquivo de cabeçalho

```c
#include <string.h>
```

## Protótipo

```c
int strncmp(string s1, string s2, size_t n);
```

# @description

Esta função funciona como [strcmp](man:strcmp), mas compara no máximo os `n` primeiros caracteres de `s1` e `s2`. É útil para checar se uma `string` começa com um determinado trecho.

# @return-value

Devolve `0` se os `n` primeiros caracteres forem iguais, um número negativo se `s1` vier antes e um número positivo se `s1` vier depois.

# @example

```c
#include <stdio.h>
#include <string.h>

int main(void)
{
    char *url = "https://cs50.harvard.edu";
    if (strncmp(url, "https://", 8) == 0)
    {
        printf("Conexao segura\n");
    }
}
```
