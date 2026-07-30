---
title: strcmp
summary: comparar duas `string`s
header: string.h
section: 3
seeAlso: [strcasecmp, strncmp, strlen, strstr]
---

# @name

strcmp - comparar duas `string`s

# @synopsis

## Arquivo de cabeçalho

```c
#include <string.h>
```

## Protótipo

```c
int strcmp(string s1, string s2);
```

# @description

Esta função compara `s1` e `s2` caractere por caractere, na ordem da tabela ASCII.

Em C, você **não** pode comparar `string`s com `==`, porque isso compararia endereços de memória, e não o conteúdo. É para isso que serve esta função.

# @return-value

Devolve `0` se as duas `string`s forem iguais, um número negativo se `s1` vier antes de `s2` e um número positivo se `s1` vier depois de `s2`.

# @example

```c
#include <cs50.h>
#include <stdio.h>
#include <string.h>

int main(void)
{
    string senha = get_string("Senha: ");
    if (strcmp(senha, "abracadabra") == 0)
    {
        printf("Bem-vindo!\n");
    }
    else
    {
        printf("Senha incorreta.\n");
    }
}
```
