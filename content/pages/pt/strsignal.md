---
title: strsignal
summary: descrever um sinal em palavras
header: string.h
section: 3
seeAlso: [2/signal, sigabbrev_np, sigdescr_np]
---

# @name

strsignal - descrever um sinal em palavras

# @synopsis

## Arquivo de cabeçalho

```c
#include <string.h>
```

## Protótipo

```c
string strsignal(int sinal);
```

# @description

Esta função devolve a descrição de um número de sinal — para `SIGINT`, por exemplo, algo como "Interrupt".

É o equivalente de [strerror](man:strerror) para os sinais tratados por [signal](man:2/signal).

# @return-value

Devolve a descrição do sinal. Não libere esse ponteiro.

# @example

```c
#include <signal.h>
#include <stdio.h>
#include <string.h>

int main(void)
{
    printf("%s\n", strsignal(SIGINT));
}
```
