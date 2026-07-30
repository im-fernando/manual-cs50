---
title: strcasecmp
summary: comparar duas `string`s ignorando maiúsculas e minúsculas
header: strings.h
section: 3
seeAlso: [3/strcmp, 3/strncmp, 3/strcasestr]
---

# @name

strcasecmp - comparar duas `string`s ignorando maiúsculas e minúsculas

# @synopsis

## Arquivo de cabeçalho

```c
#include <strings.h>
```

## Protótipo

```c
int strcasecmp(string s1, string s2);
```

# @description

Esta função compara `s1` e `s2` como [strcmp](man:strcmp), mas tratando letras maiúsculas e minúsculas como iguais. Assim, `"SIM"` e `"sim"` são consideradas iguais.

# @return-value

Devolve `0` se as duas `string`s forem iguais ignorando a caixa das letras, um número negativo se `s1` vier antes e um número positivo se `s1` vier depois.

# @example

```c
#include <cs50.h>
#include <stdio.h>
#include <strings.h>

int main(void)
{
    string resposta = get_string("Continuar? (sim/nao) ");
    if (strcasecmp(resposta, "sim") == 0)
    {
        printf("Seguindo em frente...\n");
    }
}
```
