---
title: isascii
summary: verificar se um valor está na tabela ASCII
header: ctype.h
section: 3
seeAlso: [toascii, isprint, iscntrl]
---

# @name

isascii - verificar se um valor está na tabela ASCII

# @synopsis

## Arquivo de cabeçalho

```c
#include <ctype.h>
```

## Protótipo

```c
int isascii(int c);
```

# @description

Esta função verifica se `c` está entre `0` e `127`, ou seja, se cabe na tabela ASCII original.

Ela é uma extensão, não faz parte do C padrão.

# @return-value

Devolve um valor diferente de zero (verdadeiro) se `c` for um caractere ASCII, e `0` (falso) caso contrário.

# @example

```c
#include <ctype.h>
#include <stdio.h>

int main(void)
{
    printf("%i\n", isascii('A') != 0);
}
```
