---
title: clock_gettime
summary: ler um relógio do sistema com alta precisão
header: time.h
section: 2
seeAlso: [2/time, 3/clock, nanosleep]
---

# @name

clock_gettime - ler um relógio do sistema com alta precisão

# @synopsis

## Arquivo de cabeçalho

```c
#include <time.h>
```

## Protótipo

```c
int clock_gettime(clockid_t relogio, struct timespec *destino);
```

# @description

Esta função lê o `relogio` pedido e guarda o resultado em `destino`, com precisão de nanossegundos.

Os relógios mais usados são `CLOCK_REALTIME`, que dá a hora do dia e pode ser ajustado para trás, e `CLOCK_MONOTONIC`, que só avança e por isso é o certo para medir durações.

Para cronometrar um trecho de programa, prefira esta função a [time](man:2/time), que só tem precisão de segundos.

# @return-value

Devolve `0` em caso de sucesso, ou `-1` em caso de erro.

# @example

```c
#include <stdio.h>
#include <time.h>

int main(void)
{
    struct timespec inicio, fim;
    clock_gettime(CLOCK_MONOTONIC, &inicio);

    long soma = 0;
    for (long i = 0; i < 10000000; i++)
    {
        soma += i;
    }

    clock_gettime(CLOCK_MONOTONIC, &fim);
    double segundos = (fim.tv_sec - inicio.tv_sec) +
                      (fim.tv_nsec - inicio.tv_nsec) / 1e9;
    printf("%.3f segundos\n", segundos);
}
```
