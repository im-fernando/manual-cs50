---
title: setenv
summary: definir uma variável de ambiente
header: stdlib.h
section: 3
seeAlso: [getenv, unsetenv, putenv, clearenv]
---

# @name

setenv - definir uma variável de ambiente

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdlib.h>
```

## Protótipo

```c
int setenv(string nome, string valor, int substituir);
```

# @description

Esta função define a variável de ambiente `nome` com o `valor` dado, para o programa em execução e para os que ele iniciar.

Se a variável já existir, ela só é alterada quando `substituir` for diferente de zero.

A mudança vale apenas dentro do programa: o terminal que o chamou continua com o ambiente de antes.

# @return-value

Devolve `0` em caso de sucesso, ou `-1` em caso de erro.

# @example

```c
#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    setenv("CS50_MODO", "treino", 1);
    printf("%s\n", getenv("CS50_MODO"));
}
```
