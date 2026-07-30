---
title: random
summary: gerar um número pseudoaleatório
header: stdlib.h
section: 3
seeAlso: [srandom, rand, srand, 2/time]
---

# @name

random - gerar um número pseudoaleatório

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdlib.h>
```

## Protótipo

```c
long random(void);
```

# @description

Esta função devolve um número pseudoaleatório entre `0` e `RAND_MAX`.

O número é "pseudo" aleatório porque vem de uma conta previsível a partir de uma semente. Se você não mudar a semente com [srandom](man:srandom), o programa sorteia exatamente a mesma sequência a cada execução.

Para limitar o resultado a um intervalo, use o resto da divisão: `random() % 6` devolve algo de `0` a `5`.

# @return-value

Devolve um número entre `0` e `RAND_MAX`.

# @example

```c
#include <stdio.h>
#include <stdlib.h>
#include <time.h>

int main(void)
{
    srandom(time(NULL));
    printf("Dado: %li\n", random() % 6 + 1);
}
```
