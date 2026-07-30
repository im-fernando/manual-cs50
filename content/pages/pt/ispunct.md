---
title: ispunct
summary: verificar se um caractere é um sinal de pontuação
header: ctype.h
section: 3
seeAlso: [isalnum, isprint, isspace]
---

# @name

ispunct - verificar se um caractere é um sinal de pontuação

# @synopsis

## Arquivo de cabeçalho

```c
#include <ctype.h>
```

## Protótipo

```c
int ispunct(int c);
```

# @description

Esta função verifica se `c` é um caractere imprimível que não é espaço nem alfanumérico, como `,`, `.`, `!`, `?` ou `#`.

O argumento `c` deve ser um valor que caiba em um `unsigned char` ou o valor especial
`EOF`. Na prática, é comum passar um `char` de uma `string`, como em `s[i]`.

# @return-value

Devolve um valor diferente de zero (verdadeiro) se `c` for pontuação, e `0` (falso) caso contrário.

# @example

```c
#include <ctype.h>
#include <cs50.h>
#include <stdio.h>

int main(void)
{
    string frase = get_string("Frase: ");
    int sinais = 0;
    for (int i = 0; frase[i] != '\0'; i++)
    {
        if (ispunct(frase[i]))
        {
            sinais++;
        }
    }
    printf("%i sinais de pontuacao\n", sinais);
}
```
