---
title: getpid
summary: descobrir o número do processo atual
header: unistd.h
section: 2
seeAlso: [3/getenv, 3/system]
---

# @name

getpid - descobrir o número do processo atual

# @synopsis

## Arquivo de cabeçalho

```c
#include <unistd.h>
```

## Protótipo

```c
pid_t getpid(void);
```

# @description

Esta função devolve o identificador do processo em execução, o mesmo número que aparece em ferramentas como `ps` e `top`. Serve, por exemplo, para compor nomes de arquivos temporários ou marcar mensagens de registro.

# @return-value

Devolve o identificador do processo. Esta chamada nunca falha.

# @example

```c
#include <stdio.h>
#include <unistd.h>

int main(void)
{
    printf("processo %i\n", getpid());
}
```
