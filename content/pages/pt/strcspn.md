---
title: strcspn
summary: medir o trecho inicial livre de certos caracteres
header: string.h
section: 3
seeAlso: [strspn, strpbrk, fgets]
---

# @name

strcspn - medir o trecho inicial livre de certos caracteres

# @synopsis

## Arquivo de cabeçalho

```c
#include <string.h>
```

## Protótipo

```c
size_t strcspn(string s, string proibidos);
```

# @description

Esta função é o oposto de [strspn](man:strspn): conta quantos caracteres, a partir do começo de `s`, **não** pertencem ao conjunto `proibidos`.

Um uso clássico é cortar a quebra de linha deixada por [fgets](man:fgets): `linha[strcspn(linha, "\n")] = 0;`.

# @return-value

Devolve o comprimento do trecho inicial sem nenhum dos caracteres proibidos.

# @example

```c
#include <stdio.h>
#include <string.h>

int main(void)
{
    char linha[64];
    if (fgets(linha, sizeof(linha), stdin) != NULL)
    {
        linha[strcspn(linha, "\n")] = '\0';
        printf("[%s]\n", linha);
    }
}
```
