---
title: sleep
summary: pausar o programa por alguns segundos
header: unistd.h
section: 3
seeAlso: [2/time]
---

# @name

sleep - pausar o programa por alguns segundos

# @synopsis

## Arquivo de cabeçalho

```c
#include <unistd.h>
```

## Protótipo

```c
unsigned int sleep(unsigned int segundos);
```

# @description

Esta função faz o programa parar de executar por `segundos` segundos. É útil para dar
ritmo a uma animação no terminal ou para esperar entre tentativas de alguma operação.

A pausa pode terminar antes do previsto se o programa receber um sinal do sistema.

# @return-value

Devolve `0` se a pausa durou todo o tempo pedido, ou quantos segundos ainda faltavam, caso
tenha sido interrompida.

# @example

```c
#include <stdio.h>
#include <unistd.h>

int main(void)
{
    for (int i = 3; i > 0; i--)
    {
        printf("%i...\n", i);
        sleep(1);
    }
    printf("Ja!\n");
}
```
