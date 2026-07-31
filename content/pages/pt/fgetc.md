---
title: fgetc
summary: ler um caractere de um arquivo
header: stdio.h
section: 3
seeAlso: [fputc, getchar, fgets, feof]
---

# @name

fgetc - ler um caractere de um arquivo

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
int fgetc(FILE *arquivo);
```

# @description

Esta função lê o próximo caractere do `arquivo` e avança a posição de leitura. É a versão de [getchar](man:getchar) para arquivos.

# @return-value

Devolve o caractere lido como um `int`, ou `EOF` ao chegar ao fim do arquivo ou em caso de erro. Guarde o resultado em um `int`, não em um `char`.

# @example

```c
#include <stdio.h>

int main(void)
{
    FILE *arquivo = fopen("texto.txt", "r");
    if (arquivo == NULL)
    {
        return 1;
    }

    int c;
    while ((c = fgetc(arquivo)) != EOF)
    {
        putchar(c);
    }
    fclose(arquivo);
}
```
