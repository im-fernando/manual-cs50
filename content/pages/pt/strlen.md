---
title: strlen
summary: calcular o comprimento de uma `string`
header: string.h
section: 3
seeAlso: [strcmp, strcpy, strstr]
---

# @name

strlen - calcular o comprimento de uma `string`

# @synopsis

## Arquivo de cabeçalho

```c
#include <string.h>
```

## Protótipo

```c
size_t strlen(string s);
```

# @description

Esta função conta quantos caracteres existem em `s`, sem contar o `\0` que marca o fim da `string`.

Como a contagem percorre a `string` inteira toda vez que a função é chamada, evite chamá-la dentro da condição de um laço. Guarde o resultado em uma variável antes.

# @return-value

Devolve o número de caracteres de `s`. O tipo `size_t` é um número inteiro sem sinal; você pode guardá-lo em um `int` na maioria dos casos do CS50.

# @example

```c
#include <cs50.h>
#include <stdio.h>
#include <string.h>

int main(void)
{
    string s = get_string("Texto: ");
    int n = strlen(s);
    for (int i = 0; i < n; i++)
    {
        printf("%c\n", s[i]);
    }
}
```
