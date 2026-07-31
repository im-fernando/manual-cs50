---
title: strverscmp
summary: comparar duas `string`s entendendo números de versão
header: string.h
section: 3
seeAlso: [strcmp, strcoll]
---

# @name

strverscmp - comparar duas `string`s entendendo números de versão

# @synopsis

## Arquivo de cabeçalho

```c
#include <string.h>
```

## Protótipo

```c
int strverscmp(string s1, string s2);
```

# @description

Esta função compara `s1` e `s2` tratando sequências de dígitos como números. Assim, `"arquivo10"` vem depois de `"arquivo9"`, ao contrário do que [strcmp](man:strcmp) diria.

É o critério usado para ordenar nomes de arquivos e versões de forma natural.

Esta função é uma extensão do GNU: não faz parte do C padrão e pode não existir em outros sistemas.

# @return-value

Devolve `0` se forem iguais, um número negativo se `s1` vier antes e um positivo se vier depois.

# @example

```c
#include <stdio.h>
#include <string.h>

int main(void)
{
    printf("%i\n", strverscmp("arquivo9", "arquivo10") < 0);
}
```
