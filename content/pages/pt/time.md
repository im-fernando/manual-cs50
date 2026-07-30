---
title: time
summary: obter a hora atual em segundos
header: time.h
section: 2
seeAlso: [3/srandom, 3/random, 3/srand]
---

# @name

time - obter a hora atual em segundos

# @synopsis

## Arquivo de cabeçalho

```c
#include <time.h>
```

## Protótipo

```c
time_t time(time_t *destino);
```

# @description

Esta função devolve a hora atual medida em segundos desde 1º de janeiro de 1970, data
conhecida como "época" do Unix.

Se `destino` não for `NULL`, o valor também é guardado ali. No CS50, o uso mais comum é
passar `NULL` e aproveitar apenas o retorno, como semente para sortear números com
[srandom](man:3/srandom) — assim cada execução do programa sorteia números diferentes.

# @return-value

Devolve a quantidade de segundos desde a época, ou `(time_t) -1` em caso de erro.

# @example

```c
#include <stdio.h>
#include <stdlib.h>
#include <time.h>

int main(void)
{
    srandom(time(NULL));
    printf("Numero da sorte: %li\n", random() % 100);
}
```
