---
title: timezone
summary: a diferença, em segundos, entre o fuso local e o universal
header: time.h
section: 3
seeAlso: [tzset, tzname, daylight]
---

# @name

timezone - a diferença, em segundos, entre o fuso local e o universal

# @synopsis

## Arquivo de cabeçalho

```c
#include <time.h>
```

## Protótipo

```c
extern long timezone;
```

# @description

Esta é uma variável, não uma função: guarda quantos segundos o horário local está **atrás** do universal. Repare no sinal invertido em relação ao que se costuma escrever: para o horário de Brasília, `UTC-3`, o valor é `10800`.

É preenchida por [tzset](man:tzset).

# @return-value

Não se aplica.

# @example

```c
#include <stdio.h>
#include <time.h>

int main(void)
{
    tzset();
    printf("UTC%+li\n", -timezone / 3600);
}
```
