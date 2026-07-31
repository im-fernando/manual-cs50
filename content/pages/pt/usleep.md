---
title: usleep
summary: pausar o programa por alguns microssegundos
header: unistd.h
section: 3
seeAlso: [sleep, 2/time]
---

# @name

usleep - pausar o programa por alguns microssegundos

# @synopsis

## Arquivo de cabeçalho

```c
#include <unistd.h>
```

## Protótipo

```c
int usleep(useconds_t microssegundos);
```

# @description

Esta função pausa o programa por `microssegundos` milionésimos de segundo. Use-a quando [sleep](man:sleep), que só aceita segundos inteiros, for grosseiro demais — em animações no terminal, por exemplo.

Um milésimo de segundo são 1000 microssegundos.

# @return-value

Devolve `0` em caso de sucesso, ou `-1` em caso de erro.

# @example

```c
#include <stdio.h>
#include <unistd.h>

int main(void)
{
    for (int i = 0; i < 5; i++)
    {
        printf(".");
        fflush(stdout);
        usleep(200000);
    }
    printf("\n");
}
```
