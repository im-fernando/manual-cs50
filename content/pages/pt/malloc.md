---
title: malloc
summary: reservar memória dinamicamente
header: stdlib.h
section: 3
seeAlso: [free, calloc, realloc, memset]
---

# @name

malloc - reservar memória dinamicamente

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdlib.h>
```

## Protótipo

```c
void *malloc(size_t tamanho);
```

# @description

Esta função reserva `tamanho` bytes de memória e devolve o endereço do começo dessa área.

Use-a quando só souber, durante a execução, quanta memória o programa vai precisar. A memória reservada **não** vem zerada: o que estiver lá dentro é lixo até você escrever alguma coisa.

Toda memória reservada com esta função continua ocupada até você devolvê-la com [free](man:free). Esquecer disso é o que se chama de vazamento de memória.

# @return-value

Devolve um ponteiro para a memória reservada, ou `NULL` se não houver memória suficiente. Verifique sempre se o retorno é `NULL` antes de usar o ponteiro.

# @example

```c
#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    int *numeros = malloc(3 * sizeof(int));
    if (numeros == NULL)
    {
        return 1;
    }
    numeros[0] = 1;
    numeros[1] = 2;
    numeros[2] = 3;
    printf("%i\n", numeros[2]);
    free(numeros);
}
```
