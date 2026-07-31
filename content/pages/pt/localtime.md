---
title: localtime
summary: separar um instante em ano, mês, dia e hora
header: time.h
section: 3
seeAlso: [2/time, strftime, mktime]
---

# @name

localtime - separar um instante em ano, mês, dia e hora

# @synopsis

## Arquivo de cabeçalho

```c
#include <time.h>
```

## Protótipo

```c
struct tm *localtime(const time_t *instante);
```

# @description

Esta função pega um instante devolvido por [time](man:2/time) e o quebra em campos legíveis — ano, mês, dia, hora, minuto, segundo — já no fuso horário do sistema.

Dois detalhes que costumam pegar: `tm_mon` vai de `0` a `11`, e `tm_year` conta os anos desde 1900.

# @return-value

Devolve um ponteiro para uma estrutura com os campos preenchidos, ou `NULL` em caso de erro. A memória é da biblioteca e é reaproveitada na chamada seguinte: copie o que precisar guardar.

# @example

```c
#include <stdio.h>
#include <time.h>

int main(void)
{
    time_t agora = time(NULL);
    struct tm *data = localtime(&agora);
    printf("%02i/%02i/%i\n", data->tm_mday, data->tm_mon + 1, data->tm_year + 1900);
}
```
