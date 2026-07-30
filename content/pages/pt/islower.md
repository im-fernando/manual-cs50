---
title: islower
summary: verificar se um caractere é minúsculo
header: ctype.h
section: 3
seeAlso: [isupper, toupper, tolower]
---

# @name

islower - verificar se um caractere é minúsculo

# @synopsis

## Arquivo de cabeçalho

```c
#include <ctype.h>
```

## Protótipo

```c
int islower(int c);
```

# @description

Esta função verifica se `c` é uma letra minúscula, de `a` a `z`.

O argumento `c` deve ser um valor que caiba em um `unsigned char` ou o valor especial
`EOF`. Na prática, é comum passar um `char` de uma `string`, como em `s[i]`.

# @return-value

Devolve um valor diferente de zero (verdadeiro) se `c` for minúsculo, e `0` (falso) caso contrário.

# @example

```c
#include <ctype.h>
#include <stdio.h>

int main(void)
{
    char c = 'q';
    printf("%s\n", islower(c) ? "minuscula" : "nao e minuscula");
}
```
