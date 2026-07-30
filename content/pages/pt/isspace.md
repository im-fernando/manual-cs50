---
title: isspace
summary: verificar se um caractere é um espaço em branco
header: ctype.h
section: 3
seeAlso: [isblank, isprint]
---

# @name

isspace - verificar se um caractere é um espaço em branco

# @synopsis

## Arquivo de cabeçalho

```c
#include <ctype.h>
```

## Protótipo

```c
int isspace(int c);
```

# @description

Esta função verifica se `c` é um caractere de espaço em branco: espaço, tabulação (`\t`), quebra de linha (`\n`), retorno de carro (`\r`), avanço de página (`\f`) ou tabulação vertical (`\v`).

O argumento `c` deve ser um valor que caiba em um `unsigned char` ou o valor especial
`EOF`. Na prática, é comum passar um `char` de uma `string`, como em `s[i]`.

# @return-value

Devolve um valor diferente de zero (verdadeiro) se `c` for espaço em branco, e `0` (falso) caso contrário.

# @example

```c
#include <ctype.h>
#include <cs50.h>
#include <stdio.h>

int main(void)
{
    string frase = get_string("Frase: ");
    int palavras = 1;
    for (int i = 0; frase[i] != '\0'; i++)
    {
        if (isspace(frase[i]))
        {
            palavras++;
        }
    }
    printf("%i palavras\n", palavras);
}
```
