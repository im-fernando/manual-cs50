---
title: fileno
summary: descobrir o descritor por trás de um `FILE`
header: stdio.h
section: 3
seeAlso: [fdopen, 3/isatty, 2/write]
---

# @name

fileno - descobrir o descritor por trás de um `FILE`

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
int fileno(FILE *arquivo);
```

# @description

Esta função devolve o número do descritor associado ao `arquivo`. É o caminho inverso de [fdopen](man:fdopen), e permite usar chamadas de baixo nível, como [write](man:2/write) ou [isatty](man:3/isatty), em um arquivo aberto com [fopen](man:fopen).

# @return-value

Devolve o descritor, ou `-1` se o `arquivo` não for válido.

# @example

```c
#include <stdio.h>
#include <unistd.h>

int main(void)
{
    printf("%s\n", isatty(fileno(stdout)) ? "terminal" : "redirecionado");
}
```
