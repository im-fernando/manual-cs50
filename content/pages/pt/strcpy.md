---
title: strcpy
summary: copiar uma `string`
header: string.h
section: 3
seeAlso: [strlen, malloc, strcat, memcpy]
---

# @name

strcpy - copiar uma `string`

# @synopsis

## Arquivo de cabeçalho

```c
#include <string.h>
```

## Protótipo

```c
string strcpy(string destino, string origem);
```

# @description

Esta função copia os caracteres de `origem` para `destino`, incluindo o `\0` do final.

Atribuir uma `string` a outra com `=` **não** copia o texto: as duas variáveis passam a apontar para a mesma memória. Para ter uma cópia de verdade, reserve espaço (com [malloc](man:malloc), por exemplo) e use esta função.

Cuidado: `destino` precisa ter espaço para todos os caracteres de `origem` mais o `\0`. Caso contrário, seu programa escreve fora da memória reservada.

# @return-value

Devolve `destino`.

# @example

```c
#include <cs50.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void)
{
    string s = get_string("Texto: ");
    string copia = malloc(strlen(s) + 1);
    if (copia == NULL)
    {
        return 1;
    }
    strcpy(copia, s);
    printf("%s\n", copia);
    free(copia);
}
```
