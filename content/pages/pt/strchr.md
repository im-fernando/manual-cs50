---
title: strchr
summary: procurar um caractere dentro de uma `string`
header: string.h
section: 3
seeAlso: [strstr, strlen]
---

# @name

strchr - procurar um caractere dentro de uma `string`

# @synopsis

## Arquivo de cabeçalho

```c
#include <string.h>
```

## Protótipo

```c
string strchr(string s, int c);
```

# @description

Esta função procura a primeira ocorrência do caractere `c` dentro de `s`.

# @return-value

Devolve um ponteiro para o caractere encontrado dentro de `s`, ou `NULL` se `c` não aparecer.

# @example

```c
#include <cs50.h>
#include <stdio.h>
#include <string.h>

int main(void)
{
    string email = get_string("E-mail: ");
    if (strchr(email, '@') == NULL)
    {
        printf("Isso nao parece um e-mail.\n");
    }
}
```
