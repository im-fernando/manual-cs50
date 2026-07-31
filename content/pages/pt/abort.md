---
title: abort
summary: encerrar o programa imediatamente por causa de um erro
header: stdlib.h
section: 3
seeAlso: [exit, atexit, 3/assert]
---

# @name

abort - encerrar o programa imediatamente por causa de um erro

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdlib.h>
```

## Protótipo

```c
void abort(void);
```

# @description

Esta função interrompe o programa na hora, de forma anormal: nada de tratar saídas pendentes com calma, como faz [exit](man:exit). O sistema costuma registrar o encerramento como uma falha, o que ajuda a depurar.

Use-a apenas para situações realmente irrecuperáveis; para terminar normalmente, use [exit](man:exit).

# @return-value

Não devolve nada: o programa termina.

# @example

```c
#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    int *dados = malloc(1000);
    if (dados == NULL)
    {
        fprintf(stderr, "sem memoria\n");
        abort();
    }
    free(dados);
}
```
