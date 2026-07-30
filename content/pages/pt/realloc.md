---
title: realloc
summary: mudar o tamanho de uma memória já reservada
header: stdlib.h
section: 3
seeAlso: [malloc, calloc, free]
---

# @name

realloc - mudar o tamanho de uma memória já reservada

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdlib.h>
```

## Protótipo

```c
void *realloc(void *ponteiro, size_t tamanho);
```

# @description

Esta função muda o tamanho do bloco de memória apontado por `ponteiro` para `tamanho` bytes, preservando o conteúdo que couber. Se precisar, ela reserva um bloco novo em outro lugar e copia os dados para lá — por isso o endereço devolvido pode ser diferente do que você passou.

Guarde o retorno em uma variável temporária antes de sobrescrever o ponteiro original: se a função falhar e devolver `NULL`, você ainda terá como liberar o bloco antigo.

# @return-value

Devolve um ponteiro para o bloco redimensionado, ou `NULL` se não houver memória suficiente (nesse caso, o bloco original continua válido).

# @example

```c
#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    int *numeros = malloc(2 * sizeof(int));
    if (numeros == NULL)
    {
        return 1;
    }

    int *maior = realloc(numeros, 4 * sizeof(int));
    if (maior == NULL)
    {
        free(numeros);
        return 1;
    }

    numeros = maior;
    numeros[3] = 42;
    printf("%i\n", numeros[3]);
    free(numeros);
}
```
