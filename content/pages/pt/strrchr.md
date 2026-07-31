---
title: strrchr
summary: procurar a última ocorrência de um caractere em uma `string`
header: string.h
section: 3
seeAlso: [strchr, strstr, strlen]
---

# @name

strrchr - procurar a última ocorrência de um caractere em uma `string`

# @synopsis

## Arquivo de cabeçalho

```c
#include <string.h>
```

## Protótipo

```c
string strrchr(string s, int c);
```

# @description

Esta função procura a **última** ocorrência do caractere `c` em `s`. É o espelho de [strchr](man:strchr), que procura a primeira, e serve bem para achar a extensão de um nome de arquivo.

# @return-value

Devolve um ponteiro para o caractere encontrado, ou `NULL` se `c` não aparecer em `s`.

# @example

```c
#include <stdio.h>
#include <string.h>

int main(void)
{
    char *arquivo = "foto.final.jpg";
    char *extensao = strrchr(arquivo, '.');
    if (extensao != NULL)
    {
        printf("%s\n", extensao + 1);
    }
}
```
