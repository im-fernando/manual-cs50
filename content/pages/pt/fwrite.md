---
title: fwrite
summary: escrever bytes em um arquivo
header: stdio.h
section: 3
seeAlso: [fread, fopen, fclose, fprintf]
---

# @name

fwrite - escrever bytes em um arquivo

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
size_t fwrite(const void *origem, size_t tamanho, size_t quantidade, FILE *arquivo);
```

# @description

Esta função escreve `quantidade` blocos de `tamanho` bytes cada, lidos de `origem`, no `arquivo`. É a contrapartida de [fread](man:fread) e serve para gravar dados binários exatamente como estão na memória.

# @return-value

Devolve quantos blocos foram escritos de fato. Um número menor que `quantidade` indica erro.

# @example

```c
#include <stdio.h>

int main(void)
{
    FILE *saida = fopen("copia.bin", "wb");
    if (saida == NULL)
    {
        return 1;
    }

    int numeros[] = {1, 2, 3};
    fwrite(numeros, sizeof(int), 3, saida);
    fclose(saida);
}
```
