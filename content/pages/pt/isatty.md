---
title: isatty
summary: verificar se um descritor é um terminal
header: unistd.h
section: 3
seeAlso: [2/write, 3/fflush]
---

# @name

isatty - verificar se um descritor é um terminal

# @synopsis

## Arquivo de cabeçalho

```c
#include <unistd.h>
```

## Protótipo

```c
int isatty(int fd);
```

# @description

Esta função informa se o descritor `fd` está ligado a um terminal de verdade ou a outra coisa, como um arquivo ou um cano vindo de outro programa.

É o que permite a um programa mostrar cores e barras de progresso quando alguém está olhando, e sair caladinho quando a saída vai para um arquivo.

# @return-value

Devolve `1` se `fd` for um terminal, e `0` caso contrário.

# @example

```c
#include <stdio.h>
#include <unistd.h>

int main(void)
{
    if (isatty(STDOUT_FILENO))
    {
        printf("saida no terminal\n");
    }
    else
    {
        printf("saida redirecionada\n");
    }
}
```
