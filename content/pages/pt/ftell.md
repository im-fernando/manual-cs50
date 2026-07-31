---
title: ftell
summary: descobrir a posição atual dentro de um arquivo
header: stdio.h
section: 3
seeAlso: [fseek, rewind, fopen]
---

# @name

ftell - descobrir a posição atual dentro de um arquivo

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
long ftell(FILE *arquivo);
```

# @description

Esta função devolve a posição atual do cursor no `arquivo`, contada em bytes desde o começo. Combinada com [fseek](man:fseek), é o jeito clássico de descobrir o tamanho de um arquivo: vá até o fim e pergunte onde você está.

# @return-value

Devolve a posição atual, ou `-1` em caso de erro.

# @example

```c
#include <stdio.h>

int main(void)
{
    FILE *arquivo = fopen("dados.bin", "rb");
    if (arquivo == NULL)
    {
        return 1;
    }

    fseek(arquivo, 0, SEEK_END);
    printf("%li bytes\n", ftell(arquivo));
    fclose(arquivo);
}
```
