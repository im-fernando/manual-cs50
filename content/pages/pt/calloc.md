---
title: calloc
summary: reservar memória dinamicamente já zerada
header: stdlib.h
section: 3
seeAlso: [malloc, free, realloc, memset]
---

# @name

calloc - reservar memória dinamicamente já zerada

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdlib.h>
```

## Protótipo

```c
void *calloc(size_t quantidade, size_t tamanho);
```

# @description

Esta função reserva memória para `quantidade` elementos de `tamanho` bytes cada e preenche tudo com zeros. É a alternativa a [malloc](man:malloc) quando você quer a memória limpa desde o começo.

# @return-value

Devolve um ponteiro para a memória reservada, ou `NULL` se não houver memória suficiente.

# @example

```c
#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    int *contadores = calloc(10, sizeof(int));
    if (contadores == NULL)
    {
        return 1;
    }
    printf("%i\n", contadores[5]);
    free(contadores);
}
```
