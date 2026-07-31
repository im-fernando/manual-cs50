---
title: gmtime_r
summary: separar um instante em campos no horário universal, em uma área sua
header: time.h
section: 3
seeAlso: [gmtime, localtime_r, timegm]
---

# @name

gmtime_r - separar um instante em campos no horário universal, em uma área sua

# @synopsis

## Arquivo de cabeçalho

```c
#include <time.h>
```

## Protótipo

```c
struct tm *gmtime_r(const time_t *instante, struct tm *destino);
```

# @description

Esta função faz o mesmo que [gmtime](man:gmtime), preenchendo o `destino` que você fornecer.

O sufixo `_r` indica que o resultado vai para uma área que você fornece, em vez de memória interna da biblioteca. Isso evita que uma chamada sobrescreva o resultado da outra, situação que aparece em programas com várias linhas de execução ou quando se guarda o resultado para usar depois.

# @return-value

Devolve `destino`, ou `NULL` em caso de erro.

# @example

```c
#include <stdio.h>
#include <time.h>

int main(void)
{
    time_t agora = time(NULL);
    struct tm utc;
    gmtime_r(&agora, &utc);
    printf("%02i:%02i UTC\n", utc.tm_hour, utc.tm_min);
}
```
