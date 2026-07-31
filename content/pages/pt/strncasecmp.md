---
title: strncasecmp
summary: comparar o começo de duas `string`s ignorando maiúsculas e minúsculas
header: strings.h
section: 3
seeAlso: [strcasecmp, 3/strncmp, 3/strcasestr]
---

# @name

strncasecmp - comparar o começo de duas `string`s ignorando maiúsculas e minúsculas

# @synopsis

## Arquivo de cabeçalho

```c
#include <strings.h>
```

## Protótipo

```c
int strncasecmp(string s1, string s2, size_t n);
```

# @description

Esta função compara no máximo os `n` primeiros caracteres de `s1` e `s2`, tratando maiúsculas e minúsculas como iguais. É a mistura de [strncmp](man:3/strncmp) com [strcasecmp](man:strcasecmp).

# @return-value

Devolve `0` se os `n` primeiros caracteres forem iguais ignorando a caixa, um número negativo se `s1` vier antes e um positivo se vier depois.

# @example

```c
#include <cs50.h>
#include <stdio.h>
#include <strings.h>

int main(void)
{
    string resposta = get_string("Continuar? (s/n) ");
    if (strncasecmp(resposta, "s", 1) == 0)
    {
        printf("Seguindo...\n");
    }
}
```
