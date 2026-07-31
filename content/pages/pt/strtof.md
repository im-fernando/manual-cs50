---
title: strtof
summary: converter uma `string` em um `float`, com verificação de erro
header: stdlib.h
section: 3
seeAlso: [strtod, strtold, atof]
---

# @name

strtof - converter uma `string` em um `float`, com verificação de erro

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdlib.h>
```

## Protótipo

```c
float strtof(string s, char **resto);
```

# @description

Esta função funciona como [strtod](man:strtod), mas devolve um `float`, que guarda menos casas decimais.

# @return-value

Devolve o número lido, ou `0.0` se nada pôde ser lido. Em caso de estouro, devolve `HUGE_VALF` e registra o erro em `errno`.

# @example

```c
#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    char *resto;
    printf("%.2f\n", strtof("3.14 pi", &resto));
}
```
