---
title: memmove
summary: copiar bytes entre áreas que podem se sobrepor
header: string.h
section: 3
seeAlso: [memcpy, memset, memcmp]
---

# @name

memmove - copiar bytes entre áreas que podem se sobrepor

# @synopsis

## Arquivo de cabeçalho

```c
#include <string.h>
```

## Protótipo

```c
void *memmove(void *destino, const void *origem, size_t n);
```

# @description

Esta função copia `n` bytes de `origem` para `destino`, funcionando corretamente mesmo quando as duas áreas se sobrepõem — é justamente aí que ela se diferencia de [memcpy](man:memcpy), cujo comportamento nesse caso é indefinido.

Use-a, por exemplo, para deslocar elementos dentro de um mesmo vetor.

# @return-value

Devolve `destino`.

# @example

```c
#include <stdio.h>
#include <string.h>

int main(void)
{
    char texto[] = "abcdef";
    memmove(texto + 2, texto, 4);
    printf("%s\n", texto);
}
```
