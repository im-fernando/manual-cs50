---
title: timelocal
summary: transformar uma data em instante, tratando-a como horário local
header: time.h
section: 3
seeAlso: [mktime, timegm, localtime]
---

# @name

timelocal - transformar uma data em instante, tratando-a como horário local

# @synopsis

## Arquivo de cabeçalho

```c
#include <time.h>
```

## Protótipo

```c
time_t timelocal(struct tm *data);
```

# @description

Esta função interpreta a `data` no fuso do sistema e devolve o instante correspondente. É outro nome para [mktime](man:mktime), que é o nome padrão e o que você deve preferir.

# @return-value

Devolve o instante correspondente, ou `(time_t) -1` em caso de erro.

# @example

```c
#define _DEFAULT_SOURCE
#include <stdio.h>
#include <time.h>

int main(void)
{
    struct tm data = {0};
    data.tm_mday = 25;
    data.tm_mon = 11;
    data.tm_year = 2026 - 1900;
    printf("%lli\n", (long long) timelocal(&data));
}
```
