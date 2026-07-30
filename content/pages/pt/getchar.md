---
title: getchar
summary: ler um caractere digitado
header: stdio.h
section: 3
seeAlso: [putchar, fgets, get_char]
---

# @name

getchar - ler um caractere digitado

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
int getchar(void);
```

# @description

Esta função lê o próximo caractere da entrada padrão, ou seja, do que foi digitado ou redirecionado para o programa.

# @return-value

Devolve o caractere lido como um `int`, ou `EOF` ao chegar ao fim da entrada. Guarde o resultado em um `int`, não em um `char`, para conseguir distinguir `EOF` de um caractere válido.

# @example

```c
#include <stdio.h>

int main(void)
{
    int c;
    int linhas = 0;
    while ((c = getchar()) != EOF)
    {
        if (c == '\n')
        {
            linhas++;
        }
    }
    printf("%i linhas\n", linhas);
}
```
