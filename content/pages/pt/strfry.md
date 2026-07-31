---
title: strfry
summary: embaralhar as letras de uma `string`
header: string.h
section: 3
seeAlso: [memfrob, 3/random]
---

# @name

strfry - embaralhar as letras de uma `string`

# @synopsis

## Arquivo de cabeçalho

```c
#include <string.h>
```

## Protótipo

```c
string strfry(string s);
```

# @description

Esta função embaralha aleatoriamente os caracteres de `s`, alterando a `string` original. Foi criada como brincadeira da glibc e quase não tem uso sério — mas serve bem para um jogo de anagramas.

Esta função é uma extensão do GNU: não faz parte do C padrão e pode não existir em outros sistemas.

# @return-value

Devolve `s`.

# @example

```c
#include <stdio.h>
#include <string.h>

int main(void)
{
    char palavra[] = "abracadabra";
    printf("%s\n", strfry(palavra));
}
```
