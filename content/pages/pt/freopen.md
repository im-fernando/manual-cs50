---
title: freopen
summary: reabrir um arquivo já aberto apontando para outro lugar
header: stdio.h
section: 3
seeAlso: [fopen, fclose, fflush]
---

# @name

freopen - reabrir um arquivo já aberto apontando para outro lugar

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
FILE *freopen(string caminho, string modo, FILE *arquivo);
```

# @description

Esta função fecha o `arquivo` e o reabre apontando para `caminho`, reaproveitando o mesmo ponteiro.

O uso mais comum é redirecionar a entrada ou a saída padrão do programa para um arquivo, sem mexer no resto do código.

# @return-value

Devolve o próprio `arquivo` em caso de sucesso, ou `NULL` em caso de erro.

# @example

```c
#include <stdio.h>

int main(void)
{
    if (freopen("saida.txt", "w", stdout) == NULL)
    {
        return 1;
    }
    printf("isso vai para o arquivo\n");
    fclose(stdout);
}
```
