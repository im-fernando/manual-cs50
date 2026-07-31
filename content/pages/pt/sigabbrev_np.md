---
title: sigabbrev_np
summary: obter o nome curto de um sinal
header: string.h
section: 3
seeAlso: [strsignal, sigdescr_np, 2/signal]
---

# @name

sigabbrev_np - obter o nome curto de um sinal

# @synopsis

## Arquivo de cabeçalho

```c
#include <string.h>
```

## Protótipo

```c
string sigabbrev_np(int sinal);
```

# @description

Esta função devolve o nome curto do sinal, sem o prefixo `SIG` — para `SIGINT`, devolve `"INT"`.

Esta função é uma extensão do GNU: não faz parte do C padrão e pode não existir em outros sistemas.

# @return-value

Devolve o nome curto do sinal, ou `NULL` se o número não for conhecido.

# @example

```c
#include <signal.h>
#include <stdio.h>
#include <string.h>

int main(void)
{
    printf("%s\n", sigabbrev_np(SIGINT));
}
```
