---
title: strndup
summary: copiar no máximo alguns caracteres de uma `string` em memória nova
header: string.h
section: 3
seeAlso: [strdup, strncpy, free]
---

# @name

strndup - copiar no máximo alguns caracteres de uma `string` em memória nova

# @synopsis

## Arquivo de cabeçalho

```c
#include <string.h>
```

## Protótipo

```c
string strndup(string s, size_t n);
```

# @description

Esta função funciona como [strdup](man:strdup), mas copia no máximo `n` caracteres de `s`. O resultado sempre termina em `\0`, mesmo quando o texto é cortado.

Libere a memória com [free](man:free) quando terminar.

# @return-value

Devolve um ponteiro para a cópia, ou `NULL` se não houver memória suficiente.

# @example

```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void)
{
    char *prefixo = strndup("abracadabra", 5);
    if (prefixo == NULL)
    {
        return 1;
    }
    printf("%s\n", prefixo);
    free(prefixo);
}
```
