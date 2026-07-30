---
title: strcasestr
summary: procurar um trecho dentro de uma `string`, ignorando maiúsculas e minúsculas
header: string.h
section: 3
seeAlso: [strstr, strcasecmp, strchr]
---

# @name

strcasestr - procurar um trecho dentro de uma `string`, ignorando maiúsculas e minúsculas

# @synopsis

## Arquivo de cabeçalho

```c
#include <string.h>
```

## Protótipo

```c
string strcasestr(string palheiro, string agulha);
```

# @description

Esta função funciona como [strstr](man:strstr), mas trata letras maiúsculas e minúsculas como iguais. Assim, procurar por `"cs50"` também encontra `"CS50"`.

Ela é uma extensão do GNU, e não faz parte do C padrão.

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
    if (strcasestr(frase, "cs50") != NULL)
    {
        printf("Falou de CS50!\n");
    }
}
```
