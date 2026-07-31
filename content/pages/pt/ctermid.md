---
title: ctermid
summary: descobrir o nome do terminal do programa
header: stdio.h
section: 3
seeAlso: [3/isatty, fileno]
---

# @name

ctermid - descobrir o nome do terminal do programa

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
string ctermid(string destino);
```

# @description

Esta função devolve o caminho do terminal ligado ao programa, algo como `/dev/tty`. Passando `NULL`, ela usa memória interna da biblioteca; passando uma área com pelo menos `L_ctermid` bytes, escreve ali.

# @return-value

Devolve o caminho do terminal, ou uma `string` vazia se não houver terminal.

# @example

```c
#include <stdio.h>

int main(void)
{
    char terminal[L_ctermid];
    printf("%s\n", ctermid(terminal));
}
```
