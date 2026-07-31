---
title: unsetenv
summary: remover uma variável de ambiente
header: stdlib.h
section: 3
seeAlso: [setenv, getenv, clearenv]
---

# @name

unsetenv - remover uma variável de ambiente

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdlib.h>
```

## Protótipo

```c
int unsetenv(string nome);
```

# @description

Esta função remove do ambiente a variável `nome`. Se ela não existir, nada acontece e a chamada é considerada bem-sucedida.

# @return-value

Devolve `0` em caso de sucesso, ou `-1` em caso de erro.

# @example

```c
#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    setenv("CS50_MODO", "treino", 1);
    unsetenv("CS50_MODO");
    printf("%s\n", getenv("CS50_MODO") == NULL ? "removida" : "ainda existe");
}
```
