---
title: strerrordesc_np
summary: obter a descrição de um código de erro sem tradução
header: string.h
section: 3
seeAlso: [strerror, strerrorname_np]
---

# @name

strerrordesc_np - obter a descrição de um código de erro sem tradução

# @synopsis

## Arquivo de cabeçalho

```c
#include <string.h>
```

## Protótipo

```c
string strerrordesc_np(int erro);
```

# @description

Esta função devolve a descrição do código `erro` sempre em inglês, sem passar pelo idioma configurado — útil para registros que precisam ser sempre iguais, independentemente de onde o programa rode.

Se o código não existir, devolve `NULL`, o que também serve para validar um valor de `errno`.

Esta função é uma extensão do GNU: não faz parte do C padrão e pode não existir em outros sistemas.

# @return-value

Devolve a descrição do erro, ou `NULL` se o código não for conhecido.

# @example

```c
#include <stdio.h>
#include <string.h>

int main(void)
{
    printf("%s\n", strerrordesc_np(2));
}
```
