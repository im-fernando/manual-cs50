---
title: memchr
summary: procurar um byte em uma área da memória
header: string.h
section: 3
seeAlso: [strchr, memcmp, memcpy]
---

# @name

memchr - procurar um byte em uma área da memória

# @synopsis

## Arquivo de cabeçalho

```c
#include <string.h>
```

## Protótipo

```c
void *memchr(const void *area, int c, size_t n);
```

# @description

Esta função procura o byte `c` nos `n` primeiros bytes de `area`. Diferente de [strchr](man:strchr), ela não para no `\0`, o que a torna própria para dados binários.

# @return-value

Devolve um ponteiro para o byte encontrado, ou `NULL` se ele não aparecer nos `n` bytes.

# @example

```c
#include <stdio.h>
#include <string.h>

int main(void)
{
    unsigned char dados[] = {10, 20, 30, 40};
    unsigned char *achado = memchr(dados, 30, sizeof(dados));
    printf("%s\n", achado != NULL ? "achou" : "nao achou");
}
```
