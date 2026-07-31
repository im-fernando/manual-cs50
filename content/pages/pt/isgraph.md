---
title: isgraph
summary: verificar se um caractere é visível
header: ctype.h
section: 3
seeAlso: [isprint, iscntrl, ispunct]
---

# @name

isgraph - verificar se um caractere é visível

# @synopsis

## Arquivo de cabeçalho

```c
#include <ctype.h>
```

## Protótipo

```c
int isgraph(int c);
```

# @description

Esta função verifica se `c` deixa alguma marca na tela, ou seja, se é imprimível e não é o espaço. Diferente de [isprint](man:isprint), o espaço não conta aqui.

O argumento `c` deve ser um valor que caiba em um `unsigned char` ou o valor especial
`EOF`. Na prática, é comum passar um `char` de uma `string`, como em `s[i]`.

# @return-value

Devolve um valor diferente de zero (verdadeiro) se `c` for visível, e `0` (falso) caso contrário.

# @example

```c
#include <ctype.h>
#include <stdio.h>

int main(void)
{
    printf("%i %i\n", isgraph('a') != 0, isgraph(' ') != 0);
}
```
