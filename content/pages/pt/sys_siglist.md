---
title: sys_siglist
summary: tabela com as descrições dos sinais (obsoleta)
header: string.h
section: 3
seeAlso: [strsignal, sigdescr_np, 2/signal]
---

# @name

sys_siglist - tabela com as descrições dos sinais (obsoleta)

# @synopsis

## Arquivo de cabeçalho

```c
#include <string.h>
```

## Protótipo

```c
extern const char *const sys_siglist[];
```

# @description

Esta é uma tabela, não uma função: `sys_siglist[numero]` dá a descrição do sinal.

Ela é obsoleta e não existe em todo sistema — o índice também pode estourar se o número for inválido. Prefira [strsignal](man:strsignal), que trata esse caso.

# @return-value

Não se aplica.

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
