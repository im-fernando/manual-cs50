---
title: strtoll
summary: converter uma `string` em um `long long`, com verificação de erro
header: stdlib.h
section: 3
seeAlso: [strtol, strtoull, atoll]
---

# @name

strtoll - converter uma `string` em um `long long`, com verificação de erro

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdlib.h>
```

## Protótipo

```c
long long strtoll(string s, char **resto, int base);
```

# @description

Esta função funciona como [strtol](man:strtol), mas devolve um `long long`, para números que não caberiam em um `long`.

Como ela, guarda em `resto` onde a leitura parou, o que permite saber se a `string` inteira era um número.

# @return-value

Devolve o número lido. Em caso de estouro, devolve `LLONG_MAX` ou `LLONG_MIN` e registra o erro em `errno`.

# @example

```c
#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    char *resto;
    long long n = strtoll("9007199254740993", &resto, 10);
    printf("%lli (sobrou: \"%s\")\n", n, resto);
}
```
