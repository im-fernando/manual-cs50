---
title: sscanf
summary: ler dados formatados de uma `string`
header: stdio.h
section: 3
seeAlso: [scanf, fscanf, snprintf, strtok]
---

# @name

sscanf - ler dados formatados de uma `string`

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
int sscanf(string origem, string formato, ...);
```

# @description

Esta função funciona como [scanf](man:scanf), mas lê de uma `string` em vez do que foi digitado. É prática para separar os pedaços de uma linha já lida, por exemplo com [fgets](man:fgets).

# @return-value

Devolve quantos valores foram lidos com sucesso, ou `EOF` se nada pôde ser lido.

# @example

```c
#include <stdio.h>

int main(void)
{
    char *linha = "12/03/2026";
    int dia, mes, ano;
    if (sscanf(linha, "%i/%i/%i", &dia, &mes, &ano) == 3)
    {
        printf("Ano: %i\n", ano);
    }
}
```
