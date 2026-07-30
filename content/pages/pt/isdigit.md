---
title: isdigit
summary: verificar se um caractere é um algarismo
header: ctype.h
section: 3
seeAlso: [isalnum, isalpha, isxdigit, atoi]
---

# @name

isdigit - verificar se um caractere é um algarismo

# @synopsis

## Arquivo de cabeçalho

```c
#include <ctype.h>
```

## Protótipo

```c
int isdigit(int c);
```

# @description

Esta função verifica se `c` é um algarismo decimal, de `0` a `9`.

Cuidado: ela testa o caractere, não o número. O caractere `5` de uma `string` não é o mesmo que o número `5`; para converter, veja [atoi](man:atoi).

O argumento `c` deve ser um valor que caiba em um `unsigned char` ou o valor especial
`EOF`. Na prática, é comum passar um `char` de uma `string`, como em `s[i]`.

# @return-value

Devolve um valor diferente de zero (verdadeiro) se `c` for um algarismo, e `0` (falso) caso contrário.

# @example

```c
#include <ctype.h>
#include <cs50.h>
#include <stdio.h>

int main(void)
{
    string s = get_string("Digite algo: ");
    for (int i = 0; s[i] != '\0'; i++)
    {
        if (!isdigit(s[i]))
        {
            printf("Isso nao e so numero.\n");
            return 1;
        }
    }
    printf("So numeros!\n");
}
```
