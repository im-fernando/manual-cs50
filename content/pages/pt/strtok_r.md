---
title: strtok_r
summary: quebrar uma `string` em pedaços, sem estado escondido
header: string.h
section: 3
seeAlso: [strtok, strsep]
---

# @name

strtok_r - quebrar uma `string` em pedaços, sem estado escondido

# @synopsis

## Arquivo de cabeçalho

```c
#include <string.h>
```

## Protótipo

```c
string strtok_r(string s, string separadores, char **contexto);
```

# @description

Esta função faz o mesmo que [strtok](man:strtok), mas guarda a posição atual em `contexto`, uma variável sua, em vez de em um estado interno global.

Por isso ela pode ser usada em vários pontos do programa ao mesmo tempo, inclusive em laços aninhados — situação em que `strtok` embaralha tudo.

Como `strtok`, ela modifica a `string` original.

# @return-value

Devolve o próximo pedaço, ou `NULL` quando não há mais nenhum.

# @example

```c
#include <stdio.h>
#include <string.h>

int main(void)
{
    char linha[] = "ana,bruno,carla";
    char *contexto;
    for (char *nome = strtok_r(linha, ",", &contexto); nome != NULL;
         nome = strtok_r(NULL, ",", &contexto))
    {
        printf("%s\n", nome);
    }
}
```
