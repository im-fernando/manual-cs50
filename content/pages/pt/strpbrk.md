---
title: strpbrk
summary: achar o primeiro caractere de um conjunto dentro de uma `string`
header: string.h
section: 3
seeAlso: [strchr, strspn, strcspn]
---

# @name

strpbrk - achar o primeiro caractere de um conjunto dentro de uma `string`

# @synopsis

## Arquivo de cabeçalho

```c
#include <string.h>
```

## Protótipo

```c
string strpbrk(string s, string procurados);
```

# @description

Esta função procura em `s` a primeira ocorrência de qualquer um dos caracteres de `procurados`. É como [strchr](man:strchr), mas com vários candidatos de uma vez.

# @return-value

Devolve um ponteiro para o primeiro caractere encontrado, ou `NULL` se nenhum deles aparecer.

# @example

```c
#include <stdio.h>
#include <string.h>

int main(void)
{
    char *frase = "ola, mundo!";
    char *sinal = strpbrk(frase, ",.!?");
    if (sinal != NULL)
    {
        printf("%c\n", *sinal);
    }
}
```
