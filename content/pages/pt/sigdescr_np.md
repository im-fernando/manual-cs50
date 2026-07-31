---
title: sigdescr_np
summary: obter a descrição de um sinal sem tradução
header: string.h
section: 3
seeAlso: [strsignal, sigabbrev_np, 2/signal]
---

# @name

sigdescr_np - obter a descrição de um sinal sem tradução

# @synopsis

## Arquivo de cabeçalho

```c
#include <string.h>
```

## Protótipo

```c
string sigdescr_np(int sinal);
```

# @description

Esta função devolve a descrição do sinal sempre em inglês, sem passar pelo idioma configurado, ao contrário de [strsignal](man:strsignal).

Esta função é uma extensão do GNU: não faz parte do C padrão e pode não existir em outros sistemas.

# @return-value

Devolve a descrição do sinal, ou `NULL` se o número não for conhecido.

# @example

```c
#include <signal.h>
#include <stdio.h>
#include <string.h>

int main(void)
{
    printf("%s\n", sigdescr_np(SIGTERM));
}
```
