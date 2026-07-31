---
title: bsearch
summary: procurar um elemento em um vetor ordenado
header: stdlib.h
section: 3
seeAlso: [qsort, 3/strcmp]
---

# @name

bsearch - procurar um elemento em um vetor ordenado

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdlib.h>
```

## Protótipo

```c
void *bsearch(const void *chave, const void *vetor, size_t quantidade,
              size_t tamanho, int (*comparar)(const void *, const void *));
```

# @description

Esta função faz busca binária: procura `chave` dentro de um vetor **já ordenado**, cortando o intervalo pela metade a cada passo.

Assim como [qsort](man:qsort), ela depende de uma função `comparar` que você escreve. Se o vetor não estiver ordenado, o resultado não faz sentido.

# @return-value

Devolve um ponteiro para o elemento encontrado, ou `NULL` se ele não estiver no vetor.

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
    int numeros[] = {1, 3, 5, 7, 9};
    int chave = 7;
    int *achado = bsearch(&chave, numeros, 5, sizeof(int), comparar);
    printf("%s\n", achado != NULL ? "achou" : "nao achou");
}
```
