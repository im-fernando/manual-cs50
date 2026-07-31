---
title: flockfile
summary: reservar um arquivo para a linha de execução atual
header: stdio.h
section: 3
seeAlso: [funlockfile, ftrylockfile, unlocked_stdio]
---

# @name

flockfile - reservar um arquivo para a linha de execução atual

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
void flockfile(FILE *arquivo);
```

# @description

Esta função reserva o `arquivo` para quem chamou, fazendo as demais linhas de execução esperarem até a liberação com [funlockfile](man:funlockfile).

Garante que uma sequência de escritas saia junta, sem se misturar com a de outra linha de execução. Em programas de uma linha só, não faz diferença.

# @return-value

Não devolve nada.

# @example

```c
#include <stdio.h>

int main(void)
{
    flockfile(stdout);
    printf("estas duas linhas ");
    printf("saem juntas\n");
    funlockfile(stdout);
}
```
