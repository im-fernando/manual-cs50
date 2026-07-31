---
title: difftime
summary: calcular a diferença entre dois instantes
header: time.h
section: 3
seeAlso: [2/time, clock, mktime]
---

# @name

difftime - calcular a diferença entre dois instantes

# @synopsis

## Arquivo de cabeçalho

```c
#include <time.h>
```

## Protótipo

```c
double difftime(time_t fim, time_t inicio);
```

# @description

Esta função devolve quantos segundos separam `inicio` de `fim`, dois valores obtidos com [time](man:2/time).

Ela existe porque `time_t` não é necessariamente um número comum em todo sistema; usá-la é mais seguro que subtrair na mão.

# @return-value

Devolve a diferença em segundos, como um `double`.

# @example

```c
#include <stdio.h>
#include <time.h>
#include <unistd.h>

int main(void)
{
    time_t inicio = time(NULL);
    sleep(2);
    printf("%.0f segundos\n", difftime(time(NULL), inicio));
}
```
