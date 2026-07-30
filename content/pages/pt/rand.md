---
title: rand
summary: gerar um número pseudoaleatório
header: stdlib.h
section: 3
seeAlso: [srand, random, srandom, 2/time]
---

# @name

rand - gerar um número pseudoaleatório

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdlib.h>
```

## Protótipo

```c
int rand(void);
```

# @description

Esta função devolve um número pseudoaleatório entre `0` e `RAND_MAX`. É a versão padrão do C, presente em qualquer sistema; [random](man:random) costuma gerar números de melhor qualidade, mas é uma extensão POSIX.

Defina a semente com [srand](man:srand) antes de usá-la.

# @return-value

Devolve um número entre `0` e `RAND_MAX`.

# @example

```c
#include <stdio.h>
#include <stdlib.h>
#include <time.h>

int main(void)
{
    srand(time(NULL));
    printf("Cara ou coroa: %s\n", rand() % 2 == 0 ? "cara" : "coroa");
}
```
