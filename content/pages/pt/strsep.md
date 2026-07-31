---
title: strsep
summary: quebrar uma `string` em pedaços, sem guardar estado
header: string.h
section: 3
seeAlso: [strtok, strchr, strdup]
---

# @name

strsep - quebrar uma `string` em pedaços, sem guardar estado

# @synopsis

## Arquivo de cabeçalho

```c
#include <string.h>
```

## Protótipo

```c
string strsep(char **s, string separadores);
```

# @description

Esta função quebra uma `string` em pedaços, como [strtok](man:strtok), mas sem estado interno: você mesmo mantém o ponteiro que avança, passando o endereço dele.

Outra diferença importante: ela devolve pedaços vazios quando dois separadores aparecem juntos, o que é justamente o que se quer ao ler um CSV com campos em branco.

Assim como `strtok`, ela **modifica** a `string` original, então não use com texto literal.

# @return-value

Devolve o próximo pedaço, ou `NULL` quando não há mais nenhum.

# @example

```c
#include <stdio.h>
#include <string.h>

int main(void)
{
    char linha[] = "ana,,carla";
    char *resto = linha;
    char *campo;
    while ((campo = strsep(&resto, ",")) != NULL)
    {
        printf("[%s]\n", campo);
    }
}
```
