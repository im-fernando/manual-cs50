---
title: qsort
summary: ordenar um vetor
header: stdlib.h
section: 3
seeAlso: [bsearch, 3/strcmp]
---

# @name

qsort - ordenar um vetor

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdlib.h>
```

## Protótipo

```c
void qsort(void *vetor, size_t quantidade, size_t tamanho,
           int (*comparar)(const void *, const void *));
```

# @description

Esta função ordena um vetor de `quantidade` elementos, cada um com `tamanho` bytes.

Como ela não sabe o que há dentro do vetor, você entrega uma função `comparar`, que recebe ponteiros para dois elementos e devolve um número negativo, zero ou positivo — a mesma convenção de [strcmp](man:3/strcmp).

É prática, mas vale lembrar: no CS50 costuma ser justamente o algoritmo de ordenação que se pede para você escrever.

# @return-value

Não devolve nada: o próprio vetor é reorganizado.

# @example

```c
#include <stdio.h>
#include <stdlib.h>

int comparar(const void *a, const void *b)
{
    return (*(int *) a) - (*(int *) b);
}

int main(void)
{
    int numeros[] = {5, 2, 9, 1};
    qsort(numeros, 4, sizeof(int), comparar);
    for (int i = 0; i < 4; i++)
    {
        printf("%i ", numeros[i]);
    }
    printf("\n");
}
```
