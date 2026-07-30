---
title: strstr
summary: procurar um trecho dentro de uma `string`
header: string.h
section: 3
seeAlso: [strcasestr, strchr, strcmp]
---

# @name

strstr - procurar um trecho dentro de uma `string`

# @synopsis

## Arquivo de cabeçalho

```c
#include <string.h>
```

## Protótipo

```c
string strstr(string palheiro, string agulha);
```

# @description

Esta função procura a primeira ocorrência de `agulha` dentro de `palheiro`, diferenciando maiúsculas de minúsculas.

# @return-value

Devolve um ponteiro para o começo do trecho encontrado dentro de `palheiro`, ou `NULL` se `agulha` não aparecer.

# @example

```c
#include <cs50.h>
#include <stdio.h>
#include <string.h>

int main(void)
{
    string frase = get_string("Frase: ");
    if (strstr(frase, "cs50") != NULL)
    {
        printf("Falou de CS50!\n");
    }
}
```
