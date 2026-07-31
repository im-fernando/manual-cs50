---
title: on_exit
summary: registrar uma função de encerramento que recebe o código de saída
header: stdlib.h
section: 3
seeAlso: [atexit, exit, abort]
---

# @name

on_exit - registrar uma função de encerramento que recebe o código de saída

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdlib.h>
```

## Protótipo

```c
int on_exit(void (*funcao)(int, void *), void *dado);
```

# @description

Esta função registra uma `funcao` para rodar quando o programa terminar normalmente, como [atexit](man:atexit), com dois extras: ela recebe o código passado a [exit](man:exit) e um `dado` seu.

Com isso dá para, por exemplo, apagar um arquivo temporário só quando o programa terminou em erro.

Esta função é uma extensão do GNU: não faz parte do C padrão e pode não existir em outros sistemas.

# @return-value

Devolve `0` em caso de sucesso, ou um valor diferente de zero em caso de erro.

# @example

```c
#include <stdio.h>
#include <stdlib.h>

void aoSair(int codigo, void *dado)
{
    printf("saindo com %i (%s)\n", codigo, (char *) dado);
}

int main(void)
{
    on_exit(aoSair, "tudo certo");
    return 0;
}
```
