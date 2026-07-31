---
title: ctime
summary: converter um instante em um texto pronto
header: time.h
section: 3
seeAlso: [strftime, localtime, asctime, 2/time]
---

# @name

ctime - converter um instante em um texto pronto

# @synopsis

## Arquivo de cabeçalho

```c
#include <time.h>
```

## Protótipo

```c
string ctime(const time_t *instante);
```

# @description

Esta função devolve o `instante` já formatado como texto, em inglês e no fuso do sistema, terminando com uma quebra de linha.

É o jeito mais rápido de mostrar uma data; quando quiser controlar o formato ou escrever em português, use [strftime](man:strftime).

# @return-value

Devolve o texto formatado. A memória é da biblioteca e é reaproveitada na chamada seguinte: copie o que precisar guardar.

# @example

```c
#include <stdio.h>
#include <time.h>

int main(void)
{
    time_t agora = time(NULL);
    printf("%s", ctime(&agora));
}
```
