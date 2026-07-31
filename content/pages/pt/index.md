---
title: index
summary: procurar um caractere em uma `string` (obsoleta)
header: strings.h
section: 3
seeAlso: [3/strchr, rindex]
---

# @name

index - procurar um caractere em uma `string` (obsoleta)

# @synopsis

## Arquivo de cabeçalho

```c
#include <strings.h>
```

## Protótipo

```c
string index(string s, int c);
```

# @description

Esta função procura a primeira ocorrência de `c` em `s`. É o nome antigo, herdado do BSD, de [strchr](man:3/strchr) — que é o que você deve usar hoje.

# @return-value

Devolve um ponteiro para o caractere encontrado, ou `NULL` se ele não aparecer.

# @example

```c
#include <stdio.h>
#include <strings.h>

int main(void)
{
    char *achado = index("ola, mundo", ',');
    printf("%s\n", achado != NULL ? achado : "nao achou");
}
```
