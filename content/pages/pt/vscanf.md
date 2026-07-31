---
title: vscanf
summary: ler o que foi digitado a partir de uma lista de argumentos
header: stdio.h
section: 3
seeAlso: [scanf, vfscanf, vsscanf]
---

# @name

vscanf - ler o que foi digitado a partir de uma lista de argumentos

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
int vscanf(string formato, va_list argumentos);
```

# @description

Esta função é a versão de [scanf](man:scanf) que recebe os endereços de destino empacotados em um `va_list`, de `stdarg.h`.

# @return-value

Devolve quantos valores foram lidos, ou `EOF` se nada pôde ser lido.

# @example

```c
#include <stdarg.h>
#include <stdio.h>

int ler(const char *formato, ...)
{
    va_list argumentos;
    va_start(argumentos, formato);
    int lidos = vscanf(formato, argumentos);
    va_end(argumentos);
    return lidos;
}

int main(void)
{
    int n;
    if (ler("%i", &n) == 1)
    {
        printf("%i\n", n);
    }
}
```
