---
title: vfscanf
summary: ler de um arquivo a partir de uma lista de argumentos
header: stdio.h
section: 3
seeAlso: [fscanf, vscanf, vsscanf]
---

# @name

vfscanf - ler de um arquivo a partir de uma lista de argumentos

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
int vfscanf(FILE *arquivo, string formato, va_list argumentos);
```

# @description

Esta função é a versão de [fscanf](man:fscanf) que recebe os endereços de destino empacotados em um `va_list`.

# @return-value

Devolve quantos valores foram lidos, ou `EOF` se nada pôde ser lido.

# @example

```c
#include <stdarg.h>
#include <stdio.h>

int lerDe(FILE *arquivo, const char *formato, ...)
{
    va_list argumentos;
    va_start(argumentos, formato);
    int lidos = vfscanf(arquivo, formato, argumentos);
    va_end(argumentos);
    return lidos;
}

int main(void)
{
    int n;
    lerDe(stdin, "%i", &n);
}
```
