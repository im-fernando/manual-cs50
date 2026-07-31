---
title: qsort_r
summary: ordenar um vetor passando um dado extra à comparação
header: stdlib.h
section: 3
seeAlso: [qsort, bsearch]
---

# @name

qsort_r - ordenar um vetor passando um dado extra à comparação

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdlib.h>
```

## Protótipo

```c
void qsort_r(void *vetor, size_t quantidade, size_t tamanho,
             int (*comparar)(const void *, const void *, void *), void *dado);
```

# @description

Esta função ordena como [qsort](man:qsort), mas repassa um `dado` seu a cada chamada da função de comparação.

É o que permite ordenar por um critério variável — por uma coluna escolhida em tempo de execução, por exemplo — sem recorrer a uma variável global.

# @return-value

Não devolve nada: o próprio vetor é reorganizado.

# @example

```c
#define _GNU_SOURCE
#include <stdio.h>
#include <stdlib.h>

int comparar(const void *a, const void *b, void *crescente)
{
    int diferenca = (*(int *) a) - (*(int *) b);
    return *(int *) crescente ? diferenca : -diferenca;
}

int main(void)
{
    int numeros[] = {5, 2, 9, 1};
    int crescente = 0;
    qsort_r(numeros, 4, sizeof(int), comparar, &crescente);
    for (int i = 0; i < 4; i++)
    {
        printf("%i ", numeros[i]);
    }
    printf("\n");
}
```
