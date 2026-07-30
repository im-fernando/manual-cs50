---
title: fscanf
summary: ler dados formatados de um arquivo
header: stdio.h
section: 3
seeAlso: [scanf, fopen, fclose, fgets]
---

# @name

fscanf - ler dados formatados de um arquivo

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
int fscanf(FILE *arquivo, string formato, ...);
```

# @description

Esta função funciona como [scanf](man:scanf), mas lê de um arquivo aberto com [fopen](man:fopen) em vez de ler o que foi digitado.

Como ela devolve quantos valores conseguiu ler, é comum usá-la na condição de um laço para percorrer o arquivo inteiro.

# @return-value

Devolve quantos valores foram lidos com sucesso, ou `EOF` quando chega ao fim do arquivo antes de ler qualquer valor.

# @example

```c
#include <stdio.h>

int main(void)
{
    FILE *arquivo = fopen("numeros.txt", "r");
    if (arquivo == NULL)
    {
        return 1;
    }

    int n;
    int soma = 0;
    while (fscanf(arquivo, "%i", &n) == 1)
    {
        soma += n;
    }
    fclose(arquivo);
    printf("Soma: %i\n", soma);
}
```
