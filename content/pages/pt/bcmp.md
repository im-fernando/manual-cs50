---
title: bcmp
summary: comparar bytes de duas áreas da memória (obsoleta)
header: strings.h
section: 3
seeAlso: [memcmp, bcopy, bzero]
---

# @name

bcmp - comparar bytes de duas áreas da memória (obsoleta)

# @synopsis

## Arquivo de cabeçalho

```c
#include <strings.h>
```

## Protótipo

```c
int bcmp(const void *a, const void *b, size_t n);
```

# @description

Esta função compara os `n` primeiros bytes de `a` e `b`. Ela é uma sobrevivente da era BSD e foi marcada como obsoleta: use [memcmp](man:memcmp), que faz o mesmo e ainda diz qual das áreas vem antes.

# @return-value

Devolve `0` se os `n` bytes forem iguais, e um valor diferente de zero caso contrário.

# @example

```c
#include <stdio.h>
#include <strings.h>

int main(void)
{
    char a[] = "abc";
    char b[] = "abd";
    printf("%s\n", bcmp(a, b, 3) == 0 ? "iguais" : "diferentes");
}
```
