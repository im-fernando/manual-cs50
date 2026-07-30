---
title: srandom
summary: definir a semente do gerador de números pseudoaleatórios
header: stdlib.h
section: 3
seeAlso: [random, rand, srand, 2/time]
---

# @name

srandom - definir a semente do gerador de números pseudoaleatórios

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdlib.h>
```

## Protótipo

```c
void srandom(unsigned int semente);
```

# @description

Esta função define a semente usada por [random](man:random). Chamá-la uma única vez, no começo do programa, é o suficiente.

É comum usar o horário atual como semente, com [time](man:2/time)`(NULL)`, para que cada execução sorteie números diferentes. Já para testar um programa sempre com a mesma sequência, use um valor fixo.

# @return-value

Não devolve nada.

# @example

```c
#include <stdio.h>
#include <stdlib.h>
#include <time.h>

int main(void)
{
    srandom(time(NULL));
    for (int i = 0; i < 5; i++)
    {
        printf("%li ", random() % 100);
    }
    printf("\n");
}
```
