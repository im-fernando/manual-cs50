---
title: getdelim
summary: ler até um caractere escolhido, reservando a memória necessária
header: stdio.h
section: 3
seeAlso: [getline, fgets, 3/free]
---

# @name

getdelim - ler até um caractere escolhido, reservando a memória necessária

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
ssize_t getdelim(char **linha, size_t *tamanho, int delimitador, FILE *arquivo);
```

# @description

Esta função funciona como [getline](man:getline), mas você escolhe onde a leitura para: em vez da quebra de linha, qualquer `delimitador`.

Serve, por exemplo, para ler nomes de arquivos separados por `\0`, como os que o comando `find -print0` produz. Comece com `linha` valendo `NULL` e `tamanho` valendo `0`, e libere `linha` com [free](man:3/free) no fim.

# @return-value

Devolve quantos caracteres foram lidos, ou `-1` no fim do arquivo ou em caso de erro.

# @example

```c
#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    char *campo = NULL;
    size_t tamanho = 0;
    while (getdelim(&campo, &tamanho, ';', stdin) != -1)
    {
        printf("[%s]\n", campo);
    }
    free(campo);
}
```
