---
title: ungetc
summary: devolver um caractere para a fila de leitura
header: stdio.h
section: 3
seeAlso: [getc, fgetc, fscanf]
---

# @name

ungetc - devolver um caractere para a fila de leitura

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
int ungetc(int c, FILE *arquivo);
```

# @description

Esta função coloca `c` de volta no `arquivo`, de modo que a próxima leitura o encontre de novo. O arquivo em si não muda: o caractere fica guardado em memória.

É o que salva quando você precisa "espiar" o próximo caractere para decidir o que fazer — ler um número até que apareça algo que não seja dígito, por exemplo. Garante-se apenas um caractere de volta por vez.

# @return-value

Devolve o caractere devolvido, ou `EOF` se não for possível.

# @example

```c
#include <ctype.h>
#include <stdio.h>

int main(void)
{
    int c;
    while ((c = getchar()) != EOF && isdigit(c))
    {
        putchar(c);
    }
    if (c != EOF)
    {
        ungetc(c, stdin);
    }
    printf("\n");
}
```
