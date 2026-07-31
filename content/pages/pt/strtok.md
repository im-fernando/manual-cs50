---
title: strtok
summary: quebrar uma `string` em pedaços
header: string.h
section: 3
seeAlso: [strchr, strstr, strdup]
---

# @name

strtok - quebrar uma `string` em pedaços

# @synopsis

## Arquivo de cabeçalho

```c
#include <string.h>
```

## Protótipo

```c
string strtok(string s, string separadores);
```

# @description

Esta função quebra `s` em pedaços separados por qualquer um dos caracteres de `separadores`.

Na primeira chamada, passe a `string`; nas seguintes, passe `NULL` para continuar de onde parou.

Duas ressalvas importantes: ela **modifica** a `string` original, trocando os separadores por `\0` (então não funciona com texto literal, que fica em memória só de leitura); e guarda estado interno, o que a torna imprópria para vários pontos do programa ao mesmo tempo.

# @return-value

Devolve um ponteiro para o próximo pedaço, ou `NULL` quando não há mais nenhum.

# @example

```c
#include <stdio.h>
#include <string.h>

int main(void)
{
    char linha[] = "ana,bruno,carla";
    for (char *nome = strtok(linha, ","); nome != NULL; nome = strtok(NULL, ","))
    {
        printf("%s\n", nome);
    }
}
```
