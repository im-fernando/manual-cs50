---
title: gmtime
summary: separar um instante em campos, no horário universal
header: time.h
section: 3
seeAlso: [localtime, strftime, mktime, 2/time]
---

# @name

gmtime - separar um instante em campos, no horário universal

# @synopsis

## Arquivo de cabeçalho

```c
#include <time.h>
```

## Protótipo

```c
struct tm *gmtime(const time_t *instante);
```

# @description

Esta função funciona como [localtime](man:localtime), mas usa o horário universal (UTC) em vez do fuso do sistema. Use-a quando a data precisa ser a mesma em qualquer lugar do mundo, como em registros de servidores.

# @return-value

Devolve um ponteiro para uma estrutura com os campos preenchidos, ou `NULL` em caso de erro. A memória é reaproveitada na chamada seguinte.

# @example

```c
#include <stdio.h>
#include <time.h>

int main(void)
{
    time_t agora = time(NULL);
    struct tm *utc = gmtime(&agora);
    printf("%02i:%02i UTC\n", utc->tm_hour, utc->tm_min);
}
```
