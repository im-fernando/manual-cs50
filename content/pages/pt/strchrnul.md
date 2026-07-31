---
title: strchrnul
summary: procurar um caractere, parando no fim da `string`
header: string.h
section: 3
seeAlso: [strchr, rawmemchr, strsep]
---

# @name

strchrnul - procurar um caractere, parando no fim da `string`

# @synopsis

## Arquivo de cabeçalho

```c
#include <string.h>
```

## Protótipo

```c
string strchrnul(string s, int c);
```

# @description

Esta função procura `c` em `s` como [strchr](man:strchr), com uma diferença prática: quando não encontra, devolve o endereço do `\0` final em vez de `NULL`.

Isso simplifica laços que percorrem campos separados por um caractere, porque não é preciso tratar o último caso à parte.

Esta função é uma extensão do GNU: não faz parte do C padrão e pode não existir em outros sistemas.

# @return-value

Devolve um ponteiro para o caractere encontrado ou, se ele não aparecer, para o `\0` final.

# @example

```c
#include <stdio.h>
#include <string.h>

int main(void)
{
    char *fim = strchrnul("ola", ',');
    printf("%li\n", (long) strlen("ola") - (long) strlen(fim));
}
```
