---
title: srand
summary: definir a semente de `rand`
header: stdlib.h
section: 3
seeAlso: [rand, random, srandom, 2/time]
---

# @name

srand - definir a semente de `rand`

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdlib.h>
```

## Protótipo

```c
void srand(unsigned int semente);
```

# @description

Esta função define a semente usada por [rand](man:rand). Chame-a uma única vez, no começo do programa, normalmente com [time](man:2/time)`(NULL)` como semente.

# @return-value

Não devolve nada.

# @example

```c
#include <stdio.h>
#include <stdlib.h>
#include <time.h>

int main(void)
{
    srand(time(NULL));
    printf("%i\n", rand() % 10);
}
```
