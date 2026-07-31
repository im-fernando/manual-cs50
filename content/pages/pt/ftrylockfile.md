---
title: ftrylockfile
summary: tentar reservar um arquivo sem ficar esperando
header: stdio.h
section: 3
seeAlso: [flockfile, funlockfile]
---

# @name

ftrylockfile - tentar reservar um arquivo sem ficar esperando

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
int ftrylockfile(FILE *arquivo);
```

# @description

Esta função tenta reservar o `arquivo` como [flockfile](man:flockfile), mas desiste na hora se ele já estiver reservado, em vez de esperar.

# @return-value

Devolve `0` se conseguiu reservar, ou um valor diferente de zero caso contrário.

# @example

```c
#include <stdio.h>

int main(void)
{
    if (ftrylockfile(stdout) == 0)
    {
        printf("consegui reservar\n");
        funlockfile(stdout);
    }
}
```
