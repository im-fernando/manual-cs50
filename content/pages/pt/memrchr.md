---
title: memrchr
summary: procurar a última ocorrência de um byte em uma área da memória
header: string.h
section: 3
seeAlso: [memchr, strrchr, rawmemchr]
---

# @name

memrchr - procurar a última ocorrência de um byte em uma área da memória

# @synopsis

## Arquivo de cabeçalho

```c
#include <string.h>
```

## Protótipo

```c
void *memrchr(const void *area, int c, size_t n);
```

# @description

Esta função procura a **última** ocorrência do byte `c` nos `n` primeiros bytes de `area`. É o espelho de [memchr](man:memchr), assim como [strrchr](man:strrchr) é o de [strchr](man:strchr).

Esta função é uma extensão do GNU: não faz parte do C padrão e pode não existir em outros sistemas.

# @return-value

Devolve um ponteiro para o byte encontrado, ou `NULL` se ele não aparecer.

# @example

```c
#include <stdio.h>
#include <string.h>

int main(void)
{
    char dados[] = "a/b/c";
    char *ultima = memrchr(dados, '/', sizeof(dados) - 1);
    printf("%s\n", ultima + 1);
}
```
