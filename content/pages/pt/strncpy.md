---
title: strncpy
summary: copiar no máximo alguns caracteres de uma `string`
header: string.h
section: 3
seeAlso: [strcpy, strncat, strdup, memcpy]
---

# @name

strncpy - copiar no máximo alguns caracteres de uma `string`

# @synopsis

## Arquivo de cabeçalho

```c
#include <string.h>
```

## Protótipo

```c
string strncpy(string destino, string origem, size_t n);
```

# @description

Esta função copia no máximo `n` caracteres de `origem` para `destino`.

Cuidado com a pegadinha: se `origem` tiver `n` caracteres ou mais, o `\0` final **não** é copiado, e `destino` deixa de ser uma `string` válida. Uma saída é copiar `n - 1` caracteres e escrever o `\0` você mesmo.

# @return-value

Devolve `destino`.

# @example

```c
#include <stdio.h>
#include <string.h>

int main(void)
{
    char destino[8];
    strncpy(destino, "abracadabra", sizeof(destino) - 1);
    destino[sizeof(destino) - 1] = '\0';
    printf("%s\n", destino);
}
```
