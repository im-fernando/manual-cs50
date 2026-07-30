---
title: fprintf
summary: escrever texto formatado em um arquivo
header: stdio.h
section: 3
seeAlso: [printf, fopen, fclose, sprintf]
---

# @name

fprintf - escrever texto formatado em um arquivo

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
int fprintf(FILE *arquivo, string formato, ...);
```

# @description

Esta função funciona como [printf](man:printf), mas escreve em um arquivo aberto com [fopen](man:fopen) em vez de escrever na tela.

Um uso comum é escrever mensagens de erro na saída de erros padrão, com `fprintf(stderr, ...)`.

# @return-value

Devolve quantos caracteres foram escritos, ou um valor negativo em caso de erro.

# @example

```c
#include <stdio.h>

int main(void)
{
    FILE *csv = fopen("notas.csv", "w");
    if (csv == NULL)
    {
        return 1;
    }
    fprintf(csv, "%s,%i\n", "ana", 10);
    fclose(csv);
}
```
