---
title: free
summary: liberar memória reservada dinamicamente
header: stdlib.h
section: 3
seeAlso: [malloc, calloc, realloc]
---

# @name

free - liberar memória reservada dinamicamente

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdlib.h>
```

## Protótipo

```c
void free(void *ponteiro);
```

# @description

Esta função devolve ao sistema a memória que você reservou com [malloc](man:malloc), [calloc](man:calloc) ou [realloc](man:realloc).

Cada bloco reservado deve ser liberado exatamente uma vez. Liberar duas vezes o mesmo ponteiro, ou usar a memória depois de liberá-la, faz o programa se comportar de maneira imprevisível.

Passar `NULL` para esta função é seguro: nada acontece.

# @return-value

Não devolve nada.

# @example

```c
#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    char *buffer = malloc(16);
    if (buffer == NULL)
    {
        return 1;
    }
    free(buffer);
}
```
