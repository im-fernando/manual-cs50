---
title: rand_r
summary: gerar um número pseudoaleatório com semente própria
header: stdlib.h
section: 3
seeAlso: [rand, srand, random]
---

# @name

rand_r - gerar um número pseudoaleatório com semente própria

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdlib.h>
```

## Protótipo

```c
int rand_r(unsigned int *semente);
```

# @description

Esta função gera um número pseudoaleatório a partir da `semente` que você mantém, atualizando-a a cada chamada — sem estado interno compartilhado, ao contrário de [rand](man:rand).

Isso a torna adequada a programas com várias linhas de execução, e também permite reproduzir exatamente a mesma sequência para testes. A qualidade dos números é baixa: não use para nada relacionado a segurança.

# @return-value

Devolve um número entre `0` e `RAND_MAX`.

# @example

```c
#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    unsigned int semente = 42;
    for (int i = 0; i < 3; i++)
    {
        printf("%i ", rand_r(&semente) % 100);
    }
    printf("\n");
}
```
