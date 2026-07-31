---
title: strtoull
summary: converter uma `string` em um `unsigned long long`, com verificação de erro
header: stdlib.h
section: 3
seeAlso: [strtoul, strtoll, atoll]
---

# @name

strtoull - converter uma `string` em um `unsigned long long`, com verificação de erro

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdlib.h>
```

## Protótipo

```c
unsigned long long strtoull(string s, char **resto, int base);
```

# @description

Esta função funciona como [strtoul](man:strtoul), mas devolve um `unsigned long long`. Vale a mesma ressalva: um número negativo na `string` não vira erro, e sim um valor enorme.

# @return-value

Devolve o número lido. Em caso de estouro, devolve `ULLONG_MAX` e registra o erro em `errno`.

# @example

```c
#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    char *resto;
    printf("%llu\n", strtoull("18446744073709551615", &resto, 10));
}
```
