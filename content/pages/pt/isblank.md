---
title: isblank
summary: verificar se um caractere é espaço ou tabulação
header: ctype.h
section: 3
seeAlso: [isspace, isprint]
---

# @name

isblank - verificar se um caractere é espaço ou tabulação

# @synopsis

## Arquivo de cabeçalho

```c
#include <ctype.h>
```

## Protótipo

```c
int isblank(int c);
```

# @description

Esta função verifica se `c` separa palavras dentro de uma linha, ou seja, se é um espaço ou uma tabulação (`\t`). Diferente de [isspace](man:isspace), aqui a quebra de linha não conta.

O argumento `c` deve ser um valor que caiba em um `unsigned char` ou o valor especial
`EOF`. Na prática, é comum passar um `char` de uma `string`, como em `s[i]`.

# @return-value

Devolve um valor diferente de zero (verdadeiro) se `c` for espaço ou tabulação, e `0` (falso) caso contrário.

# @example

```c
#include <ctype.h>
#include <stdio.h>

int main(void)
{
    if (isblank('\t'))
    {
        printf("tabulacao separa palavras\n");
    }
}
```
