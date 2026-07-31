---
title: ferror
summary: verificar se houve erro em um arquivo
header: stdio.h
section: 3
seeAlso: [feof, clearerr, perror]
---

# @name

ferror - verificar se houve erro em um arquivo

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
int ferror(FILE *arquivo);
```

# @description

Esta função informa se alguma operação anterior no `arquivo` falhou. Como uma leitura pode parar tanto por fim de arquivo quanto por erro, é ela que distingue os dois casos, junto com [feof](man:feof).

O indicador fica ligado até você chamar [clearerr](man:clearerr) ou [rewind](man:rewind).

# @return-value

Devolve um valor diferente de zero se houve erro, e `0` caso contrário.

# @example

```c
#include <stdio.h>

int main(void)
{
    FILE *arquivo = fopen("dados.txt", "r");
    if (arquivo == NULL)
    {
        return 1;
    }

    while (fgetc(arquivo) != EOF)
    {
        ;
    }
    if (ferror(arquivo))
    {
        printf("Deu erro na leitura.\n");
    }
    fclose(arquivo);
}
```
