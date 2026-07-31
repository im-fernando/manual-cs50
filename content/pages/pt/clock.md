---
title: clock
summary: medir o tempo de processamento usado pelo programa
header: time.h
section: 3
seeAlso: [2/time, difftime]
---

# @name

clock - medir o tempo de processamento usado pelo programa

# @synopsis

## Arquivo de cabeçalho

```c
#include <time.h>
```

## Protótipo

```c
clock_t clock(void);
```

# @description

Esta função devolve quanto tempo de processador o programa já consumiu. Para transformar em segundos, divida o valor por `CLOCKS_PER_SEC`.

Para cronometrar um trecho, guarde o valor antes e depois e subtraia. Repare que isso mede tempo de CPU, não tempo de relógio: se o programa ficar esperando algo, essa espera não conta.

# @return-value

Devolve o tempo de processador consumido, ou `(clock_t) -1` se a medição não estiver disponível.

# @example

```c
#include <stdio.h>
#include <time.h>

int main(void)
{
    clock_t inicio = clock();

    long soma = 0;
    for (long i = 0; i < 10000000; i++)
    {
        soma += i;
    }

    double segundos = (double) (clock() - inicio) / CLOCKS_PER_SEC;
    printf("%.3f segundos\n", segundos);
}
```
