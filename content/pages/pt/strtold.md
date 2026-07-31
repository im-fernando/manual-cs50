---
title: strtold
summary: converter uma `string` em um `long double`, com verificação de erro
header: stdlib.h
section: 3
seeAlso: [strtod, strtof, atof]
---

# @name

strtold - converter uma `string` em um `long double`, com verificação de erro

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdlib.h>
```

## Protótipo

```c
long double strtold(string s, char **resto);
```

# @description

Esta função funciona como [strtod](man:strtod), mas devolve um `long double`, que guarda mais casas decimais.

# @return-value

Devolve o número lido, ou `0.0` se nada pôde ser lido. Em caso de estouro, devolve `HUGE_VALL` e registra o erro em `errno`.

# @example

```c
#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    char *resto;
    printf("%.10Lf\n", strtold("3.14159265358979", &resto));
}
```
