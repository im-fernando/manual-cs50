---
title: atof
summary: converter uma `string` em um `double`
header: stdlib.h
section: 3
seeAlso: [atoi, atol]
---

# @name

atof - converter uma `string` em um `double`

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdlib.h>
```

## Protótipo

```c
double atof(string s);
```

# @description

Esta função lê o número real que está no começo de `s` e o devolve como um `double`. Ela entende ponto decimal, sinal e notação científica, como em `"1.5e3"`.

# @return-value

Devolve o número lido como um `double`, ou `0.0` se `s` não começar com um número.

# @example

```c
#include <cs50.h>
#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    string s = get_string("Preco: ");
    printf("%.2f\n", atof(s) * 1.1);
}
```
