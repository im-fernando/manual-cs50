---
title: atoi
summary: converter uma `string` em um `int`
header: stdlib.h
section: 3
seeAlso: [atof, atol, isdigit, scanf]
---

# @name

atoi - converter uma `string` em um `int`

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdlib.h>
```

## Protótipo

```c
int atoi(string s);
```

# @description

Esta função lê o número inteiro que está no começo de `s` e o devolve como um `int`. Espaços no início são ignorados, e a leitura para no primeiro caractere que não faz parte do número.

# @return-value

Devolve o número lido. Se `s` não começar com um número, devolve `0` — ou seja, não dá para distinguir a `string` `"0"` de uma `string` inválida. Quando isso importa, use `strtol`.

# @example

```c
#include <cs50.h>
#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    string s = get_string("Um numero: ");
    int n = atoi(s);
    printf("%i\n", n * 2);
}
```
