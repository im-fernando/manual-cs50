---
title: iscntrl
summary: verificar se um caractere é de controle
header: ctype.h
section: 3
seeAlso: [isprint, isgraph, isspace]
---

# @name

iscntrl - verificar se um caractere é de controle

# @synopsis

## Arquivo de cabeçalho

```c
#include <ctype.h>
```

## Protótipo

```c
int iscntrl(int c);
```

# @description

Esta função verifica se `c` é um caractere de controle, isto é, um daqueles que não aparecem na tela, como a quebra de linha, a tabulação ou o caractere nulo. É o contrário de [isprint](man:isprint).

O argumento `c` deve ser um valor que caiba em um `unsigned char` ou o valor especial
`EOF`. Na prática, é comum passar um `char` de uma `string`, como em `s[i]`.

# @return-value

Devolve um valor diferente de zero (verdadeiro) se `c` for de controle, e `0` (falso) caso contrário.

# @example

```c
#include <ctype.h>
#include <stdio.h>

int main(void)
{
    printf("%s\n", iscntrl('\n') ? "controle" : "imprimivel");
}
```
