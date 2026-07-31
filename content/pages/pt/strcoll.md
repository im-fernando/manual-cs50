---
title: strcoll
summary: comparar duas `string`s respeitando o idioma
header: string.h
section: 3
seeAlso: [strcmp, strxfrm, 3/qsort]
---

# @name

strcoll - comparar duas `string`s respeitando o idioma

# @synopsis

## Arquivo de cabeçalho

```c
#include <string.h>
```

## Protótipo

```c
int strcoll(string s1, string s2);
```

# @description

Esta função compara `s1` e `s2` seguindo as regras de ordenação do idioma configurado, em vez da ordem crua da tabela de caracteres.

É o que faz "ácido" aparecer junto de "acido" ao ordenar uma lista em português, coisa que [strcmp](man:strcmp) não faz. Para valer, o programa precisa antes chamar `setlocale(LC_COLLATE, "")`.

# @return-value

Devolve `0` se as `string`s forem equivalentes na ordenação do idioma, um número negativo se `s1` vier antes e um positivo se vier depois.

# @example

```c
#include <locale.h>
#include <stdio.h>
#include <string.h>

int main(void)
{
    setlocale(LC_COLLATE, "");
    printf("%i\n", strcoll("acido", "ácido") <= 0);
}
```
