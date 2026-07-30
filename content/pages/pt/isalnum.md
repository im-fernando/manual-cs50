---
title: isalnum
summary: verificar se um caractere é letra ou algarismo
header: ctype.h
section: 3
seeAlso: [isalpha, isdigit, ispunct]
---

# @name

isalnum - verificar se um caractere é letra ou algarismo

# @synopsis

## Arquivo de cabeçalho

```c
#include <ctype.h>
```

## Protótipo

```c
int isalnum(int c);
```

# @description

Esta função verifica se `c` é alfanumérico, isto é, uma letra (de `a` a `z`, maiúscula ou minúscula) ou um algarismo (de `0` a `9`).

O argumento `c` deve ser um valor que caiba em um `unsigned char` ou o valor especial
`EOF`. Na prática, é comum passar um `char` de uma `string`, como em `s[i]`.

# @return-value

Devolve um valor diferente de zero (verdadeiro) se `c` for letra ou algarismo, e `0` (falso) caso contrário.

# @example

```c
#include <ctype.h>
#include <cs50.h>
#include <stdio.h>

int main(void)
{
    string s = get_string("Texto: ");
    int total = 0;
    for (int i = 0; s[i] != '\0'; i++)
    {
        if (isalnum(s[i]))
        {
            total++;
        }
    }
    printf("%i caracteres alfanumericos\n", total);
}
```
