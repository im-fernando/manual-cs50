---
title: nanosleep
summary: pausar o programa com precisão de nanossegundos
header: time.h
section: 2
seeAlso: [3/sleep, 3/usleep, clock_gettime]
---

# @name

nanosleep - pausar o programa com precisão de nanossegundos

# @synopsis

## Arquivo de cabeçalho

```c
#include <time.h>
```

## Protótipo

```c
int nanosleep(const struct timespec *tempo, struct timespec *restante);
```

# @description

Esta função pausa o programa pelo `tempo` indicado, expresso em segundos e nanossegundos.

É a versão precisa de [sleep](man:3/sleep) e [usleep](man:3/usleep). Se um sinal interromper a pausa e `restante` não for `NULL`, o tempo que faltava é guardado ali — o que permite retomar a espera de onde parou.

# @return-value

Devolve `0` se a pausa durou o tempo pedido, ou `-1` se foi interrompida ou ocorreu erro.

# @example

```c
#include <stdio.h>
#include <time.h>

int main(void)
{
    struct timespec meio = {0, 500000000};
    for (int i = 0; i < 4; i++)
    {
        printf(".");
        fflush(stdout);
        nanosleep(&meio, NULL);
    }
    printf("\n");
}
```
