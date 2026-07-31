---
title: rindex
summary: procurar a última ocorrência de um caractere em uma `string` (obsoleta)
header: strings.h
section: 3
seeAlso: [3/strrchr, index]
---

# @name

rindex - procurar a última ocorrência de um caractere em uma `string` (obsoleta)

# @synopsis

## Arquivo de cabeçalho

```c
#include <strings.h>
```

## Protótipo

```c
string rindex(string s, int c);
```

# @description

Esta função procura a última ocorrência de `c` em `s`. É o nome antigo de [strrchr](man:3/strrchr), que é o preferido hoje.

# @return-value

Devolve um ponteiro para o caractere encontrado, ou `NULL` se ele não aparecer.

# @example

```c
#include <stdio.h>
#include <strings.h>

int main(void)
{
    printf("%s\n", rindex("foto.final.jpg", '.'));
}
```
