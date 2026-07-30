---
title: isupper
summary: verificar se um caractere é maiúsculo
header: ctype.h
section: 3
seeAlso: [islower, tolower, toupper]
---

# @name

isupper - verificar se um caractere é maiúsculo

# @synopsis

## Arquivo de cabeçalho

```c
#include <ctype.h>
```

## Protótipo

```c
int isupper(int c);
```

# @description

Esta função verifica se `c` é uma letra maiúscula, de `A` a `Z`.

O argumento `c` deve ser um valor que caiba em um `unsigned char` ou o valor especial
`EOF`. Na prática, é comum passar um `char` de uma `string`, como em `s[i]`.

# @return-value

Devolve um valor diferente de zero (verdadeiro) se `c` for maiúsculo, e `0` (falso) caso contrário.

# @example

```c
#include <ctype.h>
#include <stdio.h>

int main(void)
{
    char c = 'Q';
    printf("%s\n", isupper(c) ? "maiuscula" : "nao e maiuscula");
}
```
