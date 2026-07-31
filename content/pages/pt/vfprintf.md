---
title: vfprintf
summary: escrever em um arquivo a partir de uma lista de argumentos
header: stdio.h
section: 3
seeAlso: [fprintf, vprintf, vdprintf]
---

# @name

vfprintf - escrever em um arquivo a partir de uma lista de argumentos

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
int vfprintf(FILE *arquivo, string formato, va_list argumentos);
```

# @description

Esta função é a versão de [fprintf](man:fprintf) que recebe os argumentos empacotados em um `va_list`, de `stdarg.h`. É a forma usual de escrever uma função própria que registra mensagens em `stderr` ou em um arquivo de log.

# @return-value

Devolve quantos caracteres foram escritos, ou um valor negativo em caso de erro.

# @example

```c
#include <stdarg.h>
#include <stdio.h>

void erro(const char *formato, ...)
{
    va_list argumentos;
    va_start(argumentos, formato);
    vfprintf(stderr, formato, argumentos);
    va_end(argumentos);
}

int main(void)
{
    erro("nao consegui abrir %s\n", "dados.txt");
}
```
