---
title: funlockfile
summary: liberar um arquivo reservado
header: stdio.h
section: 3
seeAlso: [flockfile, ftrylockfile]
---

# @name

funlockfile - liberar um arquivo reservado

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
void funlockfile(FILE *arquivo);
```

# @description

Esta função libera um `arquivo` reservado por [flockfile](man:flockfile) ou [ftrylockfile](man:ftrylockfile). Cada reserva precisa de uma liberação correspondente.

# @return-value

Não devolve nada.

# @example

```c
#include <stdio.h>

int main(void)
{
    flockfile(stdout);
    printf("ok\n");
    funlockfile(stdout);
}
```
