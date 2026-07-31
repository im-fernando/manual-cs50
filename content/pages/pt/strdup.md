---
title: strdup
summary: fazer uma cópia de uma `string` em memória nova
header: string.h
section: 3
seeAlso: [strndup, strcpy, malloc, free]
---

# @name

strdup - fazer uma cópia de uma `string` em memória nova

# @synopsis

## Arquivo de cabeçalho

```c
#include <string.h>
```

## Protótipo

```c
string strdup(string s);
```

# @description

Esta função reserva memória do tamanho exato de `s` e copia o texto para lá, poupando você de calcular o tamanho e chamar [malloc](man:malloc) e [strcpy](man:strcpy) na mão.

A memória devolvida é sua: libere-a com [free](man:free) quando terminar.

# @return-value

Devolve um ponteiro para a cópia, ou `NULL` se não houver memória suficiente.

# @example

```c
#include <cs50.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void)
{
    string s = get_string("Texto: ");
    string copia = strdup(s);
    if (copia == NULL)
    {
        return 1;
    }
    printf("%s\n", copia);
    free(copia);
}
```
