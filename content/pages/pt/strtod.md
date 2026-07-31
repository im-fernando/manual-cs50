---
title: strtod
summary: converter uma `string` em um `double`, com verificação de erro
header: stdlib.h
section: 3
seeAlso: [atof, strtol]
---

# @name

strtod - converter uma `string` em um `double`, com verificação de erro

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdlib.h>
```

## Protótipo

```c
double strtod(string s, char **resto);
```

# @description

Esta função funciona como [strtol](man:strtol), mas para números com casas decimais: lê o número no começo de `s` e, se `resto` não for `NULL`, guarda ali onde a leitura parou.

Prefira-a a [atof](man:atof) quando precisar saber se a `string` era mesmo um número.

# @return-value

Devolve o número lido, ou `0.0` se nada pôde ser lido. Em caso de estouro, devolve `HUGE_VAL` e registra o erro em `errno`.

# @example

```c
#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    char *resto;
    double preco = strtod("19.99 reais", &resto);
    printf("%.2f, sobrou: %s\n", preco, resto);
}
```
