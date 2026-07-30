---
title: putchar
summary: escrever um caractere na tela
header: stdio.h
section: 3
seeAlso: [getchar, printf, puts]
---

# @name

putchar - escrever um caractere na tela

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
int putchar(int c);
```

# @description

Esta função escreve o caractere `c` na saída padrão. É a maneira mais direta de imprimir um caractere, sem passar por um formato como em [printf](man:printf).

# @return-value

Devolve o caractere escrito, ou `EOF` em caso de erro.

# @example

```c
#include <stdio.h>

int main(void)
{
    for (char c = 'a'; c <= 'z'; c++)
    {
        putchar(c);
    }
    putchar('\n');
}
```
