---
title: get_long_long
summary: pedir um `long long` para a pessoa usuária (removida)
header: cs50.h
section: 3
seeAlso: [get_long, get_int, get_string]
---

# @name

get_long_long - pedir um `long long` para a pessoa usuária (removida)

# @synopsis

## Arquivo de cabeçalho

```c
#include <cs50.h>
```

## Protótipo

```c
long long get_long_long(string pergunta, ...);
```

# @description

Esta função pedia à pessoa um número inteiro bem grande, do tipo `long long`.

Ela **não existe mais** nas versões atuais da CS50 Library: como `long` já dá conta de números enormes nos sistemas de hoje, ela foi retirada em favor de [get_long](man:get_long). Se você encontrar essa chamada em código antigo, troque por `get_long`.

# @return-value

Devolvia o número digitado como um `long long`, ou `LLONG_MAX` se não houvesse entrada nenhuma.

# @example

```c
#include <cs50.h>
#include <stdio.h>

int main(void)
{
    // Hoje se escreve assim:
    long cartao = get_long("Numero do cartao: ");
    printf("%li\n", cartao);
}
```
