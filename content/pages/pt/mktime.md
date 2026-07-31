---
title: mktime
summary: transformar ano, mês e dia em um instante
header: time.h
section: 3
seeAlso: [localtime, difftime, 2/time]
---

# @name

mktime - transformar ano, mês e dia em um instante

# @synopsis

## Arquivo de cabeçalho

```c
#include <time.h>
```

## Protótipo

```c
time_t mktime(struct tm *data);
```

# @description

Esta função faz o caminho inverso de [localtime](man:localtime): recebe uma data preenchida campo a campo e devolve o instante correspondente.

De quebra, ela normaliza os campos: se você disser "dia 32 de janeiro", ela corrige para 1º de fevereiro. Lembre que `tm_mon` começa em `0` e `tm_year` conta a partir de 1900.

# @return-value

Devolve o instante correspondente, ou `(time_t) -1` se a data não puder ser representada.

# @example

```c
#include <stdio.h>
#include <time.h>

int main(void)
{
    struct tm data = {0};
    data.tm_mday = 25;
    data.tm_mon = 11;
    data.tm_year = 2026 - 1900;

    time_t natal = mktime(&data);
    printf("%.0f dias para o natal\n", difftime(natal, time(NULL)) / 86400);
}
```
