---
title: getc
summary: ler um caractere de um arquivo
header: stdio.h
section: 3
seeAlso: [fgetc, putc, getchar, ungetc]
---

# @name

getc - ler um caractere de um arquivo

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
int getc(FILE *arquivo);
```

# @description

Esta função lê o próximo caractere do `arquivo`, exatamente como [fgetc](man:fgetc). A diferença é que ela pode ser implementada como macro, o que às vezes a deixa um pouquinho mais rápida — e faz com que o argumento não possa ter efeito colateral, já que pode ser avaliado mais de uma vez.

# @return-value

Devolve o caractere lido como um `int`, ou `EOF` no fim do arquivo ou em caso de erro.

# @example

```c
#include <stdio.h>

int main(void)
{
    int c = getc(stdin);
    if (c != EOF)
    {
        printf("Voce digitou %c\n", c);
    }
}
```
