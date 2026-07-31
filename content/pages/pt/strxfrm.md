---
title: strxfrm
summary: preparar uma `string` para comparações repetidas por idioma
header: string.h
section: 3
seeAlso: [strcoll, strcmp]
---

# @name

strxfrm - preparar uma `string` para comparações repetidas por idioma

# @synopsis

## Arquivo de cabeçalho

```c
#include <string.h>
```

## Protótipo

```c
size_t strxfrm(string destino, string origem, size_t n);
```

# @description

Esta função transforma `origem` em uma forma que pode ser comparada com [strcmp](man:strcmp) produzindo o mesmo resultado de [strcoll](man:strcoll).

Vale a pena quando você vai comparar as mesmas `string`s muitas vezes, como ao ordenar uma lista grande: transforma uma vez, compara barato depois.

# @return-value

Devolve o comprimento da forma transformada. Se esse valor for maior ou igual a `n`, o resultado não coube em `destino`.

# @example

```c
#include <locale.h>
#include <stdio.h>
#include <string.h>

int main(void)
{
    setlocale(LC_COLLATE, "");
    char chave[64];
    strxfrm(chave, "ácido", sizeof(chave));
    printf("%lu\n", strlen(chave));
}
```
