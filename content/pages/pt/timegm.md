---
title: timegm
summary: transformar uma data em instante, tratando-a como horário universal
header: time.h
section: 3
seeAlso: [mktime, gmtime, timelocal]
---

# @name

timegm - transformar uma data em instante, tratando-a como horário universal

# @synopsis

## Arquivo de cabeçalho

```c
#include <time.h>
```

## Protótipo

```c
time_t timegm(struct tm *data);
```

# @description

Esta função faz o mesmo que [mktime](man:mktime), mas interpreta a `data` como estando em horário universal (UTC), e não no fuso do sistema. É o caminho inverso de [gmtime](man:gmtime).

# @return-value

Devolve o instante correspondente, ou `(time_t) -1` se a data não puder ser representada.

# @example

```c
#define _DEFAULT_SOURCE
#include <stdio.h>
#include <time.h>

int main(void)
{
    struct tm data = {0};
    data.tm_mday = 1;
    data.tm_mon = 0;
    data.tm_year = 2027 - 1900;
    printf("%lli\n", (long long) timegm(&data));
}
```
