---
title: isxdigit
summary: verificar se um caractere é um algarismo hexadecimal
header: ctype.h
section: 3
seeAlso: [isdigit, isalnum]
---

# @name

isxdigit - verificar se um caractere é um algarismo hexadecimal

# @synopsis

## Arquivo de cabeçalho

```c
#include <ctype.h>
```

## Protótipo

```c
int isxdigit(int c);
```

# @description

Esta função verifica se `c` é um algarismo hexadecimal, isto é, de `0` a `9`, de `a` a `f` ou de `A` a `F`.

O argumento `c` deve ser um valor que caiba em um `unsigned char` ou o valor especial
`EOF`. Na prática, é comum passar um `char` de uma `string`, como em `s[i]`.

# @return-value

Devolve um valor diferente de zero (verdadeiro) se `c` for um algarismo hexadecimal, e `0` (falso) caso contrário.

# @example

```c
#include <ctype.h>
#include <stdio.h>

int main(void)
{
    printf("%s\n", isxdigit('e') ? "hexadecimal" : "nao e hexadecimal");
}
```
