---
title: isprint
summary: verificar se um caractere é imprimível
header: ctype.h
section: 3
seeAlso: [isblank, isspace, ispunct]
---

# @name

isprint - verificar se um caractere é imprimível

# @synopsis

## Arquivo de cabeçalho

```c
#include <ctype.h>
```

## Protótipo

```c
int isprint(int c);
```

# @description

Esta função verifica se `c` é um caractere que aparece na tela quando impresso, incluindo o espaço. Caracteres de controle, como a quebra de linha, não são imprimíveis.

O argumento `c` deve ser um valor que caiba em um `unsigned char` ou o valor especial
`EOF`. Na prática, é comum passar um `char` de uma `string`, como em `s[i]`.

# @return-value

Devolve um valor diferente de zero (verdadeiro) se `c` for imprimível, e `0` (falso) caso contrário.

# @example

```c
#include <ctype.h>
#include <stdio.h>

int main(void)
{
    for (int c = 0; c < 128; c++)
    {
        if (isprint(c))
        {
            printf("%c", c);
        }
    }
    printf("\n");
}
```
