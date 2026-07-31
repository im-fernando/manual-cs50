---
title: strtoul
summary: converter uma `string` em um inteiro sem sinal
header: stdlib.h
section: 3
seeAlso: [strtol, strtod, atoi]
---

# @name

strtoul - converter uma `string` em um inteiro sem sinal

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdlib.h>
```

## Protótipo

```c
unsigned long strtoul(string s, char **resto, int base);
```

# @description

Esta função funciona como [strtol](man:strtol), mas devolve um `unsigned long`, ou seja, um inteiro que não guarda sinal. Serve para valores que nunca são negativos, como tamanhos e endereços.

Cuidado: um número negativo na `string` não vira erro; ele "dá a volta" e produz um valor enorme.

# @return-value

Devolve o número lido. Em caso de estouro, devolve `ULONG_MAX` e registra o erro em `errno`.

# @example

```c
#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    char *resto;
    unsigned long cor = strtoul("ff8800", &resto, 16);
    printf("%lu\n", cor);
}
```
