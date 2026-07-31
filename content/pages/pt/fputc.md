---
title: fputc
summary: escrever um caractere em um arquivo
header: stdio.h
section: 3
seeAlso: [fgetc, putchar, fputs, fwrite]
---

# @name

fputc - escrever um caractere em um arquivo

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
int fputc(int c, FILE *arquivo);
```

# @description

Esta função escreve o caractere `c` no `arquivo`. É a versão de [putchar](man:putchar) para arquivos.

# @return-value

Devolve o caractere escrito, ou `EOF` em caso de erro.

# @example

```c
#include <stdio.h>

int main(void)
{
    FILE *arquivo = fopen("letras.txt", "w");
    if (arquivo == NULL)
    {
        return 1;
    }

    for (char c = 'a'; c <= 'e'; c++)
    {
        fputc(c, arquivo);
    }
    fclose(arquivo);
}
```
