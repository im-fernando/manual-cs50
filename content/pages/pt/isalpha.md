---
title: isalpha
summary: verificar se um caractere é uma letra
header: ctype.h
section: 3
seeAlso: [isalnum, isdigit, islower, isupper]
---

# @name

isalpha - verificar se um caractere é uma letra

# @synopsis

## Arquivo de cabeçalho

```c
#include <ctype.h>
```

## Protótipo

```c
int isalpha(int c);
```

# @description

Esta função verifica se `c` é uma letra do alfabeto, de `a` a `z` ou de `A` a `Z`.

O argumento `c` deve ser um valor que caiba em um `unsigned char` ou o valor especial
`EOF`. Na prática, é comum passar um `char` de uma `string`, como em `s[i]`.

# @return-value

Devolve um valor diferente de zero (verdadeiro) se `c` for uma letra, e `0` (falso) caso contrário.

# @example

```c
#include <ctype.h>
#include <stdio.h>

int main(void)
{
    char c = 'a';
    if (isalpha(c))
    {
        printf("%c e uma letra\n", c);
    }
}
```
